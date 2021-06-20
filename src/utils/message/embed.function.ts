import {MessageEmbed, User} from "discord.js";
import {Main} from "../../Main";
import * as config from '../../resources/config.json';
export function makeEmbedMessage(user: User, content: string){
    return new MessageEmbed()
        .setAuthor(user.tag, user.displayAvatarURL())
        .setColor('#FF0000')
        .setDescription(content)
        .setFooter(`Rutélia bot • ${config.prefix}help`, Main.Client.user.displayAvatarURL())
        .setTimestamp();
}
