import {OnRun} from "./on-run";
import {Client} from "@typeit/discord";
import {getRepository, Repository} from "typeorm";
import {MessageEntity} from "../../entities/message.entity.";
// @ts-ignore
import * as config from "../../resources/config.json";
import {TextChannel} from "discord.js";
import {makeEmbedMessage} from "../../utils/message/embed.function";
import {Main} from "../../Main";
const Query = require("minecraft-query");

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
                    const q = new Query({host: config.mcpeServerIp, port: config.mcpeServerPort, timeout: 7500});
                    q.fullStat()
                        .then(async success => {
                            message.edit(makeEmbedMessage(Main.Client.user, `__Status du serveur__\n\nStatus: 💚\n\nIp: ${config.mcpeServerIp}\nPort: ${config.mcpeServerPort}\nVersion: ${success['version']}\nJoueur(s) connecté(s): ${success['max_players'] + '/' + success['port']}\n`));
                        }).catch(async () => {
                        message.edit(makeEmbedMessage(Main.Client.user, `__Status du serveur__\n\nStatus: 🔴\n\nIp: ${config.mcpeServerIp}\nPort: ${config.mcpeServerPort}\nVersion: [x]\nJoueur(s) connecté(s): [x]\n`));
                    })
                } else {
                    await this.messageRepository.remove(mcpeStatsMessage);
                }
            }
        }
    }
}
