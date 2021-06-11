import {Command, CommandMessage, Guard, Infos} from "@typeit/discord";
import {NotBot} from "../../utils/guards/not-bot.guard";
import {
    targetMemberMorePowerful,
    userNotFound
} from "../../utils/expections/message.error";
import {getGuildMemberInCommand, isTargetMemberLessPowerful} from "../../utils/user/find-member.function";
import {makeEmbedMessage} from "../../utils/message/embed.function";
import {isRole} from "../../utils/guards/is-role.guard";
// @ts-ignore
import * as config from '../../resources/config.json';
import {getRepository} from "typeorm";
import {UserWarnsEntity} from "../../entities/user-warns.entity";

interface WarnListArgs {
    user: string|object
}

export abstract class WarnList{

    @Command('warnlist :user')
    @Guard(NotBot, isRole(config.staffRoleId))
    @Infos({
        description: "`warnlist [@mention|id|pseudo#tag]` - Voir la liste de warn d'un utilisateur"
    })
    async warnlist(
        command: CommandMessage<WarnListArgs>
    ) {
        const targetMember = await getGuildMemberInCommand(command);
        if(!targetMember){
            return userNotFound(command);
        }
        if(!isTargetMemberLessPowerful(command.member, targetMember)){
            return targetMemberMorePowerful(command)
        }

        const warnsRepository = getRepository(UserWarnsEntity);
        const warns = await warnsRepository.find({
            where: {
                user: {
                    userId: targetMember.id
                }
            }
        });
        const warnTexts = [];
        var i = 0;
        var j = 1;
        for (const warn of warns){
            const oneRowWarn = j +": "+ warn.reason + "\n";
            if(warnTexts[i]){
                const text = warnTexts[i] + oneRowWarn;
                if(text.length < 1500){
                    warnTexts[i] = text;
                } else {
                    warnTexts[++i] = oneRowWarn;
                }
            } else {
                warnTexts[i] = oneRowWarn;
            }
            j++;
        }
        var page = 1;
        for (const text of warnTexts){
            await command.reply(makeEmbedMessage(command.author, `Voici la liste des warns de **${targetMember.user.tag}**: \n\n${text}\n**Page: ${page++}/${warnTexts.length}**`));
        }
    }
}
