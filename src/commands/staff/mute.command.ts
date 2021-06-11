import {Command, CommandMessage, Guard, Infos} from "@typeit/discord";
import {NotBot} from "../../utils/guards/not-bot.guard";
import {HasKickPerm} from "../../utils/guards/has-kick-perm.guard";
import {clientNotPermission, targetMemberMorePowerful, userNotFound} from "../../utils/expections/message.error";
import {getGuildMemberInCommand, isTargetMemberLessPowerful} from "../../utils/user/find-member.function";
import {makeEmbedMessage} from "../../utils/message/embed.function";
import {MuteSystemManager} from "../../manager/mute-system.manager";
import {isRole} from "../../utils/guards/is-role.guard";
// @ts-ignore
import * as config from "../../resources/config.json";


interface MuteArgs {
    user: string | object
}

export abstract class MuteCommand {

    @Command('mute')
    @Guard(NotBot, isRole(config.staffRoleId))
    @Infos({
        description: '`mute [@mention|id|pseudo#tag] [raison]` - Mute un utilisateur'
    })
    async mute(
        command: CommandMessage<MuteArgs>
    ) {
        const memberToMute = await getGuildMemberInCommand(command);
        if (!memberToMute) {
            return userNotFound(command);
        }
        if (!isTargetMemberLessPowerful(command.member, memberToMute)) {
            return targetMemberMorePowerful(command)
        }
        const guild = memberToMute.guild;
        const muteManager = new MuteSystemManager(guild);
        const muteRole = await muteManager.getMuteRole();
        const hasMuteRole = memberToMute.roles.cache.find(role => role.name === 'mute');
        if (hasMuteRole) {
            command.reply(makeEmbedMessage(command.author, `**${memberToMute.user.tag}** est déjà mute`));
        } else {
            memberToMute.roles.add(muteRole)
                .then((member) => {
                    const reason = command.content.split(' ').splice(2).join(' ');
                    command.reply(makeEmbedMessage(command.author, `**${memberToMute.user.tag}** a bien été mute\nRaison: ${reason}`));
                })
                .catch(() => {
                    clientNotPermission(command);
                });
        }
    }
}
