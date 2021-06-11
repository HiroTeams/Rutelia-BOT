import {OnRun} from "./on-run";
import {Client} from "@typeit/discord";
import {replace} from "../../utils/replacer.utils";
import {DiscordStatsManager} from "../../manager/discord-stats.manager";
// @ts-ignore
import * as config from '../../resources/config.json';

export class RefreshStatusOnrun implements OnRun{

    public static readonly NAME = 'refresh-status';

    private status = config.status;
    
    private i: number = 0;

    constructor(
        private client: Client
    ) {
    }

    async onRun() {
        this.client.user && this.client.user.setActivity(replace(this.status[this.i], {
            users: await (new DiscordStatsManager().getDiscordMembers())
        }), {
            type: "PLAYING",
            name: 'Rutélia',
            url: 'https://discord.gg/yGGKpKUanX\n'
        })
        this.i = this.i + 1 < this.status.length ?  this.i += 1 : 0;
    }
}
