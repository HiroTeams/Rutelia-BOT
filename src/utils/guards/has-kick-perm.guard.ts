import { GuardFunction } from "@typeit/discord";
import {userNotPermission} from "../expections/message.error";

export const HasKickPerm: GuardFunction<"commandMessage"> = async (
    [message],
    client,
    next
) => {
    if (message.member.hasPermission("KICK_MEMBERS")) {
        await next();
    } else {
       userNotPermission(message);
    }
};
