import {Command, CommandMessage, Guard, Infos} from "@typeit/discord";
import {NotBot} from "../../utils/guards/not-bot.guard";
import {getArg} from "../../utils/getArgs/get-arg.function";
import {HasBanPerm} from "../../utils/guards/has-ban-perm.guard";
import {clientNotPermission, userNotFound} from "../../utils/expections/message.error";
import {makeEmbedMessage} from "../../utils/message/embed.function";
import {getRepository} from "typeorm";
import {UserEntity} from "../../entities/user.entity";

interface UnbanArgs {
    user: string
}

export abstract class UnbanCommand{

    @Command('unban')
    @Guard(NotBot, HasBanPerm)
    @Infos({
        description: '`unban [id|pseudo#tag]` - Débannir un utilisateur'
    })
    async unban(
        command: CommandMessage<UnbanArgs>,
    ) {
        const user = getArg(command.content, 1);
        const guild = command.guild;
        const banMembers = await guild.fetchBans().finally();
        const toUnbanMember = banMembers.find(bannedUser => bannedUser.user.id === user) || banMembers.find(bannedUser => bannedUser.user.tag === user);
        if(!toUnbanMember){
            return userNotFound(command);
        }
        guild.members.unban(toUnbanMember.user)
            .then(async (user) => {
                command.reply(makeEmbedMessage(command.author, `**${user.tag}** a bien été débanni`));
                const userRepository = getRepository(UserEntity);
                const targetUser = await userRepository.findOne({userId: user.id});
                if(!targetUser) return;
                targetUser.banTimestamp = null;
                userRepository.save(targetUser);
            })
            .catch(() => {
                clientNotPermission(command);
            })
    }
}
