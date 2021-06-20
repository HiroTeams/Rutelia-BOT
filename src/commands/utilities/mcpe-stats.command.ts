import {Command, CommandMessage, Guard, Infos} from "@typeit/discord";
import {makeEmbedMessage} from "../../utils/message/embed.function";
import {NotBot} from "../../utils/guards/not-bot.guard";
// @ts-ignore
import * as config from "../../resources/config.json";
import {getRepository} from "typeorm";
import {MessageEntity} from "../../entities/message.entity.";
import {IsAdminGuard} from "../../utils/guards/is-admin.guard";

const Query = require("minecraft-query");

export abstract class McpeStats {
    @Command('mcpestats')
    @Guard(NotBot, IsAdminGuard)
    @Infos({
        description: '`mcpestats` - Message status du serveur pocketmine'
    })
    async giveaway(
        command: CommandMessage
    ) {
        const q = new Query({host: config.mcpeServerIp, port: config.mcpeServerPort, timeout: 7500});
        const messageRepository = getRepository(MessageEntity);
        q.fullStat()
            .then(async success => {
                console.log(success)
                const message = await command.reply(makeEmbedMessage(command.author, `__Status du serveur__\n\nStatus: 💚\n\nIp: ${config.mcpeServerIp}\nPort: ${config.mcpeServerPort}\nVersion: ${success['version']}\nJoueur(s) connecté(s): ${success['max_players'] + '/' + success['port']}\n`));
                messageRepository.save(messageRepository.create({
                    messageId: message.id,
                    channelId: message.channel.id,
                    reference: 'mcpe-stats'
                }));

            }).catch(async () => {
            const message = await command.reply(makeEmbedMessage(command.author, `__Status du serveur__\n\nStatus: 🔴\n\nIp: ${config.mcpeServerIp}\nPort: ${config.mcpeServerPort}\nVersion: [x]\nJoueur(s) connecté(s): [x]\n`));
            messageRepository.save(messageRepository.create({
                messageId: message.id,
                channelId: message.channel.id,
                reference: 'mcpe-stats'
            }));
        })

    }
}
