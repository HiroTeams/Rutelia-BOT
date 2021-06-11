import {Command, CommandMessage, Guard, Infos} from "@typeit/discord";
import {NotBot} from "../../utils/guards/not-bot.guard";
import {
    mustInsertReason,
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

interface UnWarnArgs {
    user: string|object;
    number: number;
}

export abstract class UnWarn{

    @Command('unwarn :user :number')
    @Guard(NotBot, isRole(config.staffRoleId))
    @Infos({
        description: "`unwarn [@mention|id|pseudo#tag] [numéro]` - Retirer un warn à un utilisateur"
    })
    async unwarn(
        command: CommandMessage<UnWarnArgs>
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
        const targetWarn = warns[command.args.number - 1];
        if(!targetWarn){
            return command.reply(makeEmbedMessage(command.author, `Le numéro du warn est introuvable`));

        }
        await warnsRepository.remove(targetWarn);
        command.reply(makeEmbedMessage(command.author, `Le warn numéro ${command.args.number} de **${targetMember.user.tag}** a bien été retiré (**${targetWarn.reason}**)`));
    }
}
