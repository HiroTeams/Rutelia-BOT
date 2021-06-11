import {Command, CommandMessage, Guard, Infos} from "@typeit/discord";
import {NotBot} from "../../utils/guards/not-bot.guard";
import {
    clientNotPermission,
    mustInsertTime, mustInsertValidTime,
    targetMemberMorePowerful,
    userNotFound
} from "../../utils/expections/message.error";
import {getGuildMemberInCommand, isTargetMemberLessPowerful} from "../../utils/user/find-member.function";
import {makeEmbedMessage} from "../../utils/message/embed.function";
import {convertStringTime} from "../../utils/time/convert-time.utils";
import {getRepository} from "typeorm";
import {UserEntity} from "../../entities/user.entity";
import * as dateFormat  from 'dateformat';
import {isRole} from "../../utils/guards/is-role.guard";
// @ts-ignore
import * as config from "../../resources/config.json";
import {MuteSystemManager} from "../../manager/mute-system.manager";

interface BanArgs {
    user: string|object,
    time: string
}
export abstract class TempMute{

    @Command('tempmute :user :time')
    @Guard(NotBot, isRole(config.staffRoleId))
    @Infos({
        description: '`tempmute [@mention|id|pseudo#tag] [1w, 4d, 10h, 20m,...] [raison]` - Mute un utilisateur temporairement'
    })
    async tempmute(
        command: CommandMessage<BanArgs>,
    ) {
        const memberToMute = await getGuildMemberInCommand(command);
        if(!memberToMute){
            return userNotFound(command);
        }
        if(!isTargetMemberLessPowerful(command.member, memberToMute)){
            return targetMemberMorePowerful(command)
        }
        if(!command.args.time) return mustInsertTime(command);
        const timeToMute = convertStringTime(command.args.time);
        if(!timeToMute) return mustInsertValidTime(command);
        const endBanMute = new Date(Date.now() + timeToMute);
        const muteManager = new MuteSystemManager(command.guild);
        const muteRole = await muteManager.getMuteRole();
        const reason = command.content.split(' ').splice(3).join(' ');
        memberToMute.roles.add(muteRole)
            .then(async (member) => {
                const userRepository = getRepository(UserEntity);
                const memberToBanEntity = await userRepository.preload({userId: memberToMute.id, muteTimestamp: endBanMute});
                await userRepository.save(memberToBanEntity);
                command.reply(makeEmbedMessage(command.author, `**${member.user.tag}** a bien été mute jusqu'à **${dateFormat(endBanMute, "HH:MM dd/mm/yyyy")}**\nRaison: ${reason}`));
            })
            .catch(() => {
                clientNotPermission(command);
            });

    }
}
