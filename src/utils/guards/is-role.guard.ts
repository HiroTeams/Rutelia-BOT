import {Client} from "@typeit/discord";
import {Message} from "discord.js";
import {userNotPermission} from "../expections/message.error";

export function isRole(roleId: string) {
    // @ts-ignore
    return async ([message]: Message, client: Client, next) => {
        const roles = message.guild.roles;
        const member = message.member;
        const rolePosition = (await roles.fetch(roleId)).rawPosition;
        const aboveRole = [];
        for(const [id, role] of roles.cache.entries()){
            if(role.rawPosition >= rolePosition){
                aboveRole.push(id);
            }
        }
        const memberRole = member._roles;
        if(memberRole.filter(x => aboveRole.includes(x)).length !== 0 || member.hasPermission("ADMINISTRATOR")){
            await next();
        } else {
            userNotPermission(message);
        }
    };
}
