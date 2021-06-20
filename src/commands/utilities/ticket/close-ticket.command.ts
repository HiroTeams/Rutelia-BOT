import {Client, Command, CommandMessage, Guard, Infos} from "@typeit/discord";
import {NotBot} from "../../../utils/guards/not-bot.guard";
import {makeEmbedMessage} from "../../../utils/message/embed.function";

export abstract class CloseTicket{
    @Command('close')
    @Guard(NotBot)
    @Infos({
        description: '`close` - Fermer un ticket'
    })
    async closeticket(
        command: CommandMessage
    ){
        const channelId = command.channel.id;
        const channel = command.guild.channels.cache.get(channelId);
        if(channel.name.startsWith('ticket-')){
            await command.reply(makeEmbedMessage(command.author, 'Ce ticket va être supprimé dans 5 secondes...'));
            setTimeout(() => {
                channel.delete();
            }, 5000)
        } else {
            command.reply("Tu n'est pas dans un salon ticket")
        }
    }
}
