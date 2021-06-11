import {MessageEmbed, User} from "discord.js";
import {Main} from "../../Main";

export function makeEmbedMessage(user: User, content: string){
    return new MessageEmbed()
        .setAuthor(user.tag, user.displayAvatarURL())
        .setColor('#FF0000')
        .setDescription(content)
        .setFooter(`Rutélia bot • +help`, Main.Client.user.displayAvatarURL())
        .setTimestamp();
}
