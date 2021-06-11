import {OnRun} from "./on-run";
import {Client} from "@typeit/discord";
import {createQueryBuilder, getRepository, Repository} from "typeorm";
import {UserEntity} from "../../entities/user.entity";
import {MuteSystemManager} from "../../manager/mute-system.manager";
// @ts-ignore
import * as config from '../../resources/config.json';

export class CheckTempMute implements OnRun {
    public static readonly NAME = 'check-tempmute';

    private userRepository: Repository<UserEntity> = getRepository(UserEntity);

    constructor(
        private client: Client
    ) {
    }

    async onRun() {

        const unmuteUsers = await createQueryBuilder(UserEntity, 'ban')
            .where('Datetime(ban.muteTimestamp) < Datetime(:time)', {time: new Date().toISOString()})
            .getMany();
        const guild = this.client.guilds.cache.get(config.discordId);
        if (!guild) return;
        const muteManager = new MuteSystemManager(guild);
        const muteRole = await muteManager.getMuteRole();
        for (const user of unmuteUsers) {
            const member = guild.members.cache.get(user.userId);
            if (member) {
                member.roles.remove(muteRole);
            }
            this.userRepository.save(await this.userRepository.preload({userId: user.userId, muteTimestamp: null}));
        }
    }
}
