import {ArgsOf, Client, Discord, On} from "@typeit/discord";
import {makeEmbedMessage} from "../utils/message/embed.function";
// @ts-ignore
import * as config from '../resources/config.json'
@Discord()
export abstract class onMessage{

    @On('message')
    async onPingBot(
        [message]: ArgsOf<"message">,
        client: Client
    ){
        if(!message.author.bot){
            if(message.mentions.has(client.user)){
                message.reply(makeEmbedMessage(message.author, "`"+ config.prefix +"help` pour voir la liste des commande"))
            }
        }
    }

}
