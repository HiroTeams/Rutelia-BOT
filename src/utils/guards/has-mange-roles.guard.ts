import { GuardFunction } from "@typeit/discord";
import {userNotPermission} from "../expections/message.error";

export const HasManageRole: GuardFunction<"commandMessage"> = async (
    [message],
    client,
    next
) => {
    if (message.member.hasPermission("MANAGE_ROLES")) {
        await next();
    } else {
        userNotPermission(message);
    }
};
