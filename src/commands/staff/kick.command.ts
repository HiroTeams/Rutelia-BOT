import {Command, CommandMessage, Guard, Infos} from "@typeit/discord";
import {NotBot} from "../../utils/guards/not-bot.guard";
import {HasKickPerm} from "../../utils/guards/has-kick-perm.guard";
import {clientNotPermission, targetMemberMorePowerful, userNotFound} from "../../utils/expections/message.error";
import {getGuildMemberInCommand, isTargetMemberLessPowerful} from "../../utils/user/find-member.function";
import {makeEmbedMessage} from "../../utils/message/embed.function";

interface KickArgs {
    user: string|object
}

export abstract class KickCommand{

    @Command('kick')
    @Guard(NotBot, HasKickPerm)
    @Infos({
        description: '`kick [@mention|id|pseudo#tag] [raison]` - Kick un utilisateur'
    })
    async kick(
        command: CommandMessage<KickArgs>
    ) {
        const memberToKick = await getGuildMemberInCommand(command);
        if(!memberToKick){
            return userNotFound(command);
        }
        if(!isTargetMemberLessPowerful(command.member, memberToKick)){
            return targetMemberMorePowerful(command)
        }
        const reason = command.content.split(' ').splice(2).join(' ');
        memberToKick.kick(reason)
            .then((member) => {
                command.reply(makeEmbedMessage(command.author, `**${member.user.tag}** a bien été kick\nRaison: ${reason}`));
            })
            .catch(() => {
                clientNotPermission(command);
            })
    }
}
