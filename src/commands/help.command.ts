import {Client, Command, CommandMessage, Description, Guard, Infos} from "@typeit/discord";
import {makeEmbedMessage} from "../utils/message/embed.function";
// @ts-ignore
import * as config from '../resources/config.json';
import {NotBot} from "../utils/guards/not-bot.guard";

export abstract class HelpCommand{


    @Command('help')
    @Guard(NotBot)
    @Infos({
        description: '`help` - commande d\'aide'
    })
    help(
        command: CommandMessage,
    ){
        var helps = "**__Liste des commandes:__** \n\n";
        Client.getCommands().forEach((commandInfo) => {
            helps = helps + "" + config.prefix + "" +commandInfo.description + "\n"
        })
        helps = helps + `\n\`Nombre de commandes\`: ${Client.getCommands().length}`
        command.reply(makeEmbedMessage(command.author, helps));
    }
}
