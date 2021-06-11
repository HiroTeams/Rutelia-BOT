import {Command, CommandMessage, Guard, Infos} from "@typeit/discord";
import {NotBot} from "../../utils/guards/not-bot.guard";
import {
    clientNotPermission,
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

interface WarnArgs {
    user: string|object,
    reason: string
}

export abstract class Warn{

    @Command('warn :user :reason')
    @Guard(NotBot, isRole(config.staffRoleId))
    @Infos({
        description: '`warn [@mention|id|pseudo#tag] [raison]` - Warn un utilisateur'
    })
    async warn(
        command: CommandMessage<WarnArgs>
    ) {
        const memberToWarn = await getGuildMemberInCommand(command);
        if(!memberToWarn){
            return userNotFound(command);
        }
        if(!isTargetMemberLessPowerful(command.member, memberToWarn)){
            return targetMemberMorePowerful(command)
        }
        if(!command.args.reason){
            return mustInsertReason(command);
        }
        const reason = command.content.split(' ').splice(2).join(' ');
        const warnsRepository = getRepository(UserWarnsEntity);
        // @ts-ignore
       const warn = warnsRepository.create({
           user: memberToWarn.id,
           reason
       });
       await warnsRepository.save(warn);
       command.reply(makeEmbedMessage(command.author, `**${command.author.tag}** a bien été warn pour **${reason}**`));
    }
}
