import {Client, Command, CommandMessage, Guard, Infos} from "@typeit/discord";
import {replace} from "../../../utils/replacer.utils";
import {makeEmbedMessage} from "../../../utils/message/embed.function";
import {getRepository} from "typeorm";
import {MessageEntity} from "../../../entities/message.entity.";
import {NotBot} from "../../../utils/guards/not-bot.guard";
import {IsAdminGuard} from "../../../utils/guards/is-admin.guard";


export abstract class CreateTicket{


    @Command('createticket')
    @Guard(NotBot, IsAdminGuard)
    @Infos({
        description: '`createticket` - Créer un message de creation de ticket à réaction'
    })
    async createticket(
        command: CommandMessage,
        client: Client
    ){
        var text = command.content.split(' ').splice(1).join(' ');
        text = replace(text, {
            'line': "\n"
        });
        const message = await command.reply(makeEmbedMessage(client.user, text));
        message.react('💌');
        const messageRepository = getRepository(MessageEntity);
        const messageEntity = messageRepository.create({
            channelId: message.channel.id,
            messageId: message.id,
            reference: 'ticket'
        });
        messageRepository.save(messageEntity);
        command.delete();
    }
}
