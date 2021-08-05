import {OnRun} from "./on-run";
import {Client} from "@typeit/discord";
import {getRepository, Repository} from "typeorm";
import {MessageEntity} from "../../entities/message.entity.";
// @ts-ignore
import * as config from "../../resources/config.json";
import {TextChannel} from "discord.js";
import {makeEmbedMessage} from "../../utils/message/embed.function";
import {Main} from "../../Main";
const fetch = require('node-fetch');

export class CheckMcpeStats implements OnRun{
    public static readonly NAME = 'check-mcpe-stats';
    private messageRepository: Repository<MessageEntity>;

    constructor(private client: Client) {
        this.messageRepository = getRepository(MessageEntity);
    }

    async onRun() {
        const mcpeStatsMessages = await this.messageRepository.find({
            where: {
                reference: 'mcpe-stats'
            }
        });
        const guild = this.client.guilds.cache.get(config.discordId);
        if(!guild) return;
        for (const mcpeStatsMessage of mcpeStatsMessages){
            const channel = guild.channels.cache.get(mcpeStatsMessage.channelId);
            if(channel instanceof TextChannel){
                var message;
                try {
                    message = channel.messages.cache.get(mcpeStatsMessage.messageId) || await channel.messages.fetch(mcpeStatsMessage.messageId);
                }catch (e) {

                }
                if(message){
                    try {
                        await fetch(`https://api.mcsrvstat.us/bedrock/2/${config.mcpeServerIp}:${config.mcpeServerPort}`)
                            .then(res => res.json())
                            .then(async (json) => {
                                if(json.online){
                                    message.edit(makeEmbedMessage(Main.Client.user, `__Status du serveur__\n\nStatus: 💚\n\nIp: ${config.mcpeServerIp}\nPort: ${config.mcpeServerPort}\nVersion: ${json['version']}\nJoueur(s) connecté(s): ${json.players.online + '/' + json.players.max}\n`));
                                } else {
                                    message.edit(makeEmbedMessage(Main.Client.user, `__Status du serveur__\n\nStatus: 🔴\n\nIp: ${config.mcpeServerIp}\nPort: ${config.mcpeServerPort}\nVersion: [x]\nJoueur(s) connecté(s): [x]\n`));
                                }
                            });
                    } catch (error) {
                        console.log(error);
                    }
                } else {
                    await this.messageRepository.remove(mcpeStatsMessage);
                }
            }
        }
    }
}
