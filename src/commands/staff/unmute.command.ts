import {Command, CommandMessage, Guard, Infos} from "@typeit/discord";
import {NotBot} from "../../utils/guards/not-bot.guard";
import {clientNotPermission, targetMemberMorePowerful, userNotFound} from "../../utils/expections/message.error";
import {getGuildMemberInCommand, isTargetMemberLessPowerful} from "../../utils/user/find-member.function";
import {makeEmbedMessage} from "../../utils/message/embed.function";
import {isRole} from "../../utils/guards/is-role.guard";
// @ts-ignore
import * as config from "../../resources/config.json";
import {MuteSystemManager} from "../../manager/mute-system.manager";
import {getRepository} from "typeorm";
import {UserEntity} from "../../entities/user.entity";

interface UnMuteArgs {
    user: string | object
}

export abstract class UnMuteCommand {

    @Command('unmute')
    @Guard(NotBot, isRole(config.staffRoleId))
    @Infos({
        description: '`unmute [@mention|id|pseudo#tag]` - Démute un utilisateur'
    })
    async unmute(
        command: CommandMessage<UnMuteArgs>
    ) {
        const memberToUnmute = await getGuildMemberInCommand(command);
        if (!memberToUnmute) {
            return userNotFound(command);
        }
        if (!isTargetMemberLessPowerful(command.member, memberToUnmute)) {
            return targetMemberMorePowerful(command)
        }
        const guild = memberToUnmute.guild;
        const muteManger = new MuteSystemManager(guild);
        const muteRole = await muteManger.getMuteRole();
        const hasMuteRole = memberToUnmute.roles.cache.find(role => role.name === 'mute');
        if (hasMuteRole) {
            memberToUnmute.roles.remove(muteRole)
                .then(async (member) => {
                    command.reply(makeEmbedMessage(command.author, `**${memberToUnmute.user.tag}** a bien été unmute`));
                    const userRepository = getRepository(UserEntity);
                    const targetUser = await userRepository.findOne({userId: member.id});
                    if(!targetUser) return;
                    targetUser.muteTimestamp = null;
                    userRepository.save(targetUser);
                })
                .catch(() => {
                    clientNotPermission(command);
                });
        } else {
            command.reply(makeEmbedMessage(command.author, `**${memberToUnmute.user.tag}** n'est pas mute`));
        }
    }
}
