import {CommandMessage} from "@typeit/discord";
import {Role} from "discord.js";
import {getArg} from "../getArgs/get-arg.function";

export async function getRoleInCommand(command: CommandMessage, argRange: number = 2, roleRange: number = 0): Promise<Role>{
    const role = getArg(command.content, argRange);
    const guild = command.guild;
    const roleToFind = command.mentions.roles.array()[roleRange]
        || guild.roles.cache.get(role)
        || guild.roles.cache.find((guildRole) => guildRole.name === role);
    // @ts-ignore
    return roleToFind;
}
