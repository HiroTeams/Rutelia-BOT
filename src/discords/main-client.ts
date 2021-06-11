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

@Discord(config.prefix, {
    import: [
        Path.join(__dirname, "..", "commands", "**/**/**/*.ts")
    ]
})
export class MainClient {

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
        command.reply(makeEmbedMessage(command.author, "Commande invalide !\n\n`+help` pour voir la liste des commande"));
    }
}
