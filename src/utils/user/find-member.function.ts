import {CommandMessage} from "@typeit/discord";
import {GuildMember, Role} from "discord.js";
import {getArg} from "../getArgs/get-arg.function";

/**
 *
 * @param command
 * @param range
 * @param roleRange
 */
export async function getGuildMemberInCommand(command: CommandMessage, argRange: number = 1, memberRange: number = 0): Promise<GuildMember>{
    const user = getArg(command.content, argRange);
    const guild = command.guild;
    let userToFind = command.mentions.members.array()[memberRange] || guild.members.cache.get(user);
    if(!userToFind){
        const guildMembers = await guild.members.fetch();
        userToFind = guildMembers.get(user) || guildMembers.find((value) => value.user.tag === user);
    }
    return userToFind;
}

/**
 *
 * @param self
 * @param target
 */
export function isTargetMemberLessPowerful(self: GuildMember, target: GuildMember): boolean{
    const owner = self.guild.owner;
    if(self === owner){
        return true;
    }
    if(target === owner){
        return false;
    }
    return self.roles.highest.rawPosition > target.roles.highest.rawPosition;
}

/**
 *
 * @param self
 * @param targetRole
 */
export function isTargetRoleLessPowerful(self: GuildMember, targetRole: Role): boolean{
    if(self === self.guild.owner){
        return true;
    }
    return self.roles.highest.rawPosition > targetRole.rawPosition;
}
