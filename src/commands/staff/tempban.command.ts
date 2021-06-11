import {Command, CommandMessage, Guard, Infos} from "@typeit/discord";
import {HasBanPerm} from "../../utils/guards/has-ban-perm.guard";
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

interface BanArgs {
    user: string|object,
    time: string
}
export abstract class Tempban{

    @Command('tempban :user :time')
    @Guard(NotBot, HasBanPerm)
    @Infos({
        description: '`tempban [@mention|id|pseudo#tag] [1w, 4d, 10h, 20m,...] [raison]` - Bannir un utilisateur temporairement'
    })
    async tempban(
        command: CommandMessage<BanArgs>,
    ) {
        const memberToBan = await getGuildMemberInCommand(command);
        if(!memberToBan){
            return userNotFound(command);
        }
        if(!isTargetMemberLessPowerful(command.member, memberToBan)){
            return targetMemberMorePowerful(command)
        }
        if(!command.args.time) return mustInsertTime(command);
        const timeToBan = convertStringTime(command.args.time);
        if(!timeToBan) return mustInsertValidTime(command);
        const endBanTime = new Date(Date.now() + timeToBan);
        const reason = command.content.split(' ').splice(3).join(' ');
        memberToBan.ban({
            reason: reason
        })
            .then(async (member) => {
                const userRepository = getRepository(UserEntity);
                const memberToBanEntity = await userRepository.preload({userId: memberToBan.id, banTimestamp: endBanTime});
                await userRepository.save(memberToBanEntity);
                command.reply(makeEmbedMessage(command.author, `**${member.user.tag}** a bien été ban jusqu'à **${dateFormat(endBanTime, "HH:MM dd/mm/yyyy")}**\nRaison: ${reason}`));
            })
            .catch(() => {
                clientNotPermission(command);
            })
    }
}
