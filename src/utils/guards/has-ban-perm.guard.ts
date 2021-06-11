import { GuardFunction } from "@typeit/discord";
import {userNotPermission} from "../expections/message.error";

export const HasBanPerm: GuardFunction<"commandMessage"> = async (
    [message],
    client,
    next
) => {
    if (message.member.hasPermission("BAN_MEMBERS")) {
        await next();
    } else {
        userNotPermission(message);
    }
};
