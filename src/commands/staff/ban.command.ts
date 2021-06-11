import {Command, CommandMessage, Guard, Infos, Next} from "@typeit/discord";
import {HasBanPerm} from "../../utils/guards/has-ban-perm.guard";
import {NotBot} from "../../utils/guards/not-bot.guard";
import {
    clientNotPermission,
    mustInsertReason,
    targetMemberMorePowerful,
    userNotFound
} from "../../utils/expections/message.error";
import {getGuildMemberInCommand, isTargetMemberLessPowerful} from "../../utils/user/find-member.function";
import {makeEmbedMessage} from "../../utils/message/embed.function";

interface TempBanArgs {
    user: string|object,
    reason: string
}
export abstract class BanCommand{

    @Command('ban')
    @Guard(NotBot, HasBanPerm)
    @Infos({
        description: '`ban [@mention|id|pseudo#tag] [raison]` - Bannir un utilisateur'
    })
    async ban(
        command: CommandMessage<TempBanArgs>,
    ) {
        const memberToBan = await getGuildMemberInCommand(command);
        if(!memberToBan){
            return userNotFound(command);
        }
        if(!isTargetMemberLessPowerful(command.member, memberToBan)){
            return targetMemberMorePowerful(command)
        }
        const reason = command.content.split(' ').splice(2).join(' ');
        memberToBan.ban({
            reason: reason
        })
            .then((member) => {
                command.reply(makeEmbedMessage(command.author, `**${member.user.tag}** a bien été ban\nRaison: ${reason}`));
            })
            .catch(() => {
                clientNotPermission(command);
            })
    }
}
