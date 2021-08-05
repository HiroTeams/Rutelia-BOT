import {Command, CommandMessage, Guard, Infos} from "@typeit/discord";
import {makeEmbedMessage} from "../../utils/message/embed.function";
import {NotBot} from "../../utils/guards/not-bot.guard";
// @ts-ignore
import * as config from "../../resources/config.json";
import {getRepository} from "typeorm";
import {MessageEntity} from "../../entities/message.entity.";
import {IsAdminGuard} from "../../utils/guards/is-admin.guard";

const fetch = require('node-fetch');

export abstract class McpeStats {
    @Command('mcpestats')
    @Guard(NotBot, IsAdminGuard)
    @Infos({
        description: '`mcpestats` - Message status du serveur pocketmine'
    })
    async giveaway(
        command: CommandMessage
    ) {
        const messageRepository = getRepository(MessageEntity);
        try {
            await fetch(`https://api.mcsrvstat.us/bedrock/2/${config.mcpeServerIp}:${config.mcpeServerPort}`)
                .then(res => res.json())
                .then(async (json) => {
                    if(json.online){
                        const message = await command.reply(makeEmbedMessage(command.author, `__Status du serveur__\n\nStatus: 💚\n\nIp: ${config.mcpeServerIp}\nPort: ${config.mcpeServerPort}\nVersion: ${json['version']}\nJoueur(s) connecté(s): ${json.players.online + '/' + json.players.max}\n`));
                        messageRepository.save(messageRepository.create({
                            messageId: message.id,
                            channelId: message.channel.id,
                            reference: 'mcpe-stats'
                        }));
                    } else {
                        const message = await command.reply(makeEmbedMessage(command.author, `__Status du serveur__\n\nStatus: 🔴\n\nIp: ${config.mcpeServerIp}\nPort: ${config.mcpeServerPort}\nVersion: [x]\nJoueur(s) connecté(s): [x]\n`));
                        messageRepository.save(messageRepository.create({
                            messageId: message.id,
                            channelId: message.channel.id,
                            reference: 'mcpe-stats'
                        }));
                    }
                });
        } catch (error) {
            console.log(error);
        }
    }
}
