import {ArgsOf, CommandMessage, CommandNotFound, Discord, On} from "@typeit/discord";
import * as Path from "path";
import {makeEmbedMessage} from "../utils/message/embed.function";
import {TaskMap} from "../task/task.map";
import {getRepository, Repository} from "typeorm";
import {ChannelEntity} from "../entities/channel.entity";
import {DatabaseManager} from "../manager/database.manager";
// @ts-ignore
import * as config from '../resources/config.json'
import {TextChannel} from "discord.js";
import * as dotenv from 'dotenv';
dotenv.config();

var extension = 'js';
if(process.env.MODE === 'build'){
    extension = 'ts';
}

@Discord(config.prefix, {
    import: [
        Path.join(__dirname, "..", "commands", "**/**/**/*." + extension)
    ]
})
export abstract class MainClient {

    private task: TaskMap;
    private channelRepository: Repository<ChannelEntity> = getRepository(ChannelEntity);

    constructor() {
        this.task = new TaskMap();
    }

    @On('ready')
    async onReady() {
        new DatabaseManager().init();
    }

    @On("guildMemberAdd")
    async memberJoin([member]: ArgsOf<"guildMemberAdd">): Promise<void> {
        if(!member.user.bot){
            new DatabaseManager().registerNewUser(member.user.id);
        }
        const role = member.guild.roles.cache.get(config.defaultRoleId) || await member.guild.roles.fetch(config.defaultRoleId);
        if (role){
            member.roles.add(role);
        }
        const joinChannel = await this.channelRepository.findOne({reference: 'join'})
        if (joinChannel) {
            const guildChannel = member.guild.channels.cache.get(joinChannel.channelId);
            if (guildChannel instanceof TextChannel) {
                guildChannel.send(makeEmbedMessage(member.user, `Bienvenue <@${member.id}>`));
            }
        }
    }
    
    @On('guildMemberRemove')
    async memberQuit([member]: ArgsOf<"guildMemberRemove">) {
        const quitChannel = await this.channelRepository.findOne({reference: 'quit'})
        if (quitChannel) {
            const guildChannel = member.guild.channels.cache.get(quitChannel.channelId);
            if (guildChannel instanceof TextChannel) {
                guildChannel.send(makeEmbedMessage(member.user, `${member.user.username} vient de quitter le serveur`));
            }
        }

    }

    @CommandNotFound()
    commandNotFound(command: CommandMessage) {
        command.reply(makeEmbedMessage(command.author, "Commande invalide !\n\n`"+config.prefix+"help` pour voir la liste des commande"));
    }
}
