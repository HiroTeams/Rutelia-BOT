import {Command, CommandMessage, Guard, Infos} from "@typeit/discord";
import {NotBot} from "../../utils/guards/not-bot.guard";
import {clientNotPermission, targetRoleMorePowerful, userNotFound} from "../../utils/expections/message.error";
import {getGuildMemberInCommand, isTargetRoleLessPowerful} from "../../utils/user/find-member.function";
import {HasManageRole} from "../../utils/guards/has-mange-roles.guard";
import {getRoleInCommand} from "../../utils/roles/find-role.function";
import {makeEmbedMessage} from "../../utils/message/embed.function";

interface UnbanArgs {
    user: string|object,
    role: string|object
}

export abstract class Unban{

    @Command('role')
    @Guard(NotBot, HasManageRole)
    @Infos({
        description: '`role [@mention|id|pseudo#tag] [@role|id|nom]` - Mettre un role à un utilisateur'
    })
    async role(
        command: CommandMessage<UnbanArgs>,
    ) {
        const toSetRoleUser = await getGuildMemberInCommand(command);
        if(!toSetRoleUser){
            return userNotFound(command);
        }
        let roleToSet = await getRoleInCommand(command);
        if(!isTargetRoleLessPowerful(command.member, roleToSet)){
            return targetRoleMorePowerful(command);
        }
        // @ts-ignore
        if(toSetRoleUser._roles.includes(roleToSet.id)){
            toSetRoleUser.roles.remove(roleToSet)
                .then((guildMember) => {
                    command.reply(makeEmbedMessage(command.author, `**${guildMember.user.tag}** a bien perdu le role **${roleToSet.name}**`));
                })
                .catch(() => {
                    clientNotPermission(command);
                });
        } else {
            toSetRoleUser.roles.add(roleToSet)
                .then((guildMember) => {
                    command.reply(makeEmbedMessage(command.author, `**${guildMember.user.tag}** a bien reçu le role **${roleToSet.name}**`));
                })
                .catch(() => {
                    clientNotPermission(command);
                });
        }
    }
}
