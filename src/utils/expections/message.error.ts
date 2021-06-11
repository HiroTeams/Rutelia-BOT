import {CommandMessage} from "@typeit/discord";

/**
 *
 * @param command
 */
export function clientNotPermission(command: CommandMessage): void {
    command.reply("Je n'ai pas la permission de de faire cela");
}

/**
 *
 * @param command
 */
export function userNotPermission(command: CommandMessage): void {
    command.reply("Tu n'as pas la permission d'utiliser cette commande");
}

/**
 *
 * @param command
 */
export function userNotFound(command: CommandMessage): void {
    command.reply("L'utilisateur est introuvable");
}

export function targetMemberMorePowerful(command: CommandMessage): void{
    command.reply("L'utilisateur sélectionné est plus puissant que toi");
}

export function targetRoleMorePowerful(command: CommandMessage): void{
    command.reply("Le role sélectionné est plus puissant que toi");
}

export function mustInsertTime(command: CommandMessage): void {
    command.reply("Tu dois insérer le temps")
}

export function mustInsertValidTime(command: CommandMessage): void {
    command.reply("Tu dois insérer un temps valide")
}

export function mustInsertReason(command: CommandMessage): void {
    command.reply("Tu dois insérer la raison")
}
