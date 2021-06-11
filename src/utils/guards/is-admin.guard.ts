import { GuardFunction } from "@typeit/discord";
import {userNotPermission} from "../expections/message.error";

export const IsAdminGuard: GuardFunction<"commandMessage"> = async (
    [message],
    client,
    next
) => {
    if (message.member.hasPermission("ADMINISTRATOR")) {
        await next();
    } else {
        userNotPermission(message);
    }
};
