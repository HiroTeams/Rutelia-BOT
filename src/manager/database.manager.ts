import {Main} from "../Main";
import {getConnection, getRepository} from "typeorm";
import {UserEntity} from "../entities/user.entity";
// @ts-ignore
import * as config from '../resources/config.json';

export class DatabaseManager {
    async init() {
        const guild = await Main.Client.guilds.fetch(config.discordId);
        if (!guild) {
            console.warn('[WARN] Discord principale introuvable ! Veillez vérifier la configuration');
            return;
        }
        console.info(`[INFO] Initialisation des utilisateurs en cours...`);
        const timeStamp = Date.now();
        const connection = getConnection();
        const userRepository = connection.getRepository(UserEntity);
        var i = 0;
        for (const member of guild.members.cache.array()) {
            if (member.user.bot) continue;
            const id = member.id;
            const targetUser = await userRepository.findOne({
                userId: id
            })
            if (targetUser) continue;
            await userRepository.save({
                userId: id
            });
            i++;
        }
        console.info(`[INFO] Initialisation de ${i} utilisateur(s) en ${Date.now() - timeStamp} ms`);
    }

    async registerNewUser(id: string) {
        const userRepository = getRepository(UserEntity);
        const targetUser = await userRepository.findOne({
            userId: id
        })
        if (targetUser) return;
        await userRepository.save({
            userId: id
        });
    }
}
