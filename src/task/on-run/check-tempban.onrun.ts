import {OnRun} from "./on-run";
import {Client} from "@typeit/discord";
import {createQueryBuilder, getRepository, Repository} from "typeorm";
import {UserEntity} from "../../entities/user.entity";
// @ts-ignore
import * as config from '../../resources/config.json'

export class CheckTempBan implements OnRun{
    public static readonly NAME = 'check-tempban';

    private userRepository: Repository<UserEntity> = getRepository(UserEntity);

    constructor(
        private client: Client
    ) {}

    async onRun() {
        const unbanUsers = await createQueryBuilder(UserEntity, 'giveaway')
            .where('Datetime(giveaway.banTimestamp) < Datetime(:time)', {time: new Date().toISOString()})
            .getMany();
        const guild = this.client.guilds.cache.get(config.discordId);
        if(!guild) return;
        const banMembers = await guild.fetchBans();

        for (const user of unbanUsers){
            const toUnbanMember = banMembers.find(bannedUser => bannedUser.user.id === user.userId);
            if(toUnbanMember) {
                guild.members.unban(toUnbanMember.user);
            }
            this.userRepository.save(await this.userRepository.preload({userId: user.userId, banTimestamp: null}));
        }

    }
}
