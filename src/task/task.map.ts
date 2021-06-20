import {Client} from "@typeit/discord";
import {Main} from "../Main";
import {OnRun} from "./on-run/on-run";
import {RefreshStatusOnrun} from "./on-run/refresh-status.onrun";
import {CheckTempBan} from "./on-run/check-tempban.onrun";
import {CheckTempMute} from "./on-run/check-tempmute.onrun";
import {RefreshServerStatus} from "./on-run/refresh-server-status.onrun";
import {CheckGiveaway} from "./on-run/check-giveaway";
import {CheckMcpeStats} from "./on-run/check-mcpe-stats.onrun";

export class TaskMap {
    private client: Client;

    private runners: Map<string, OnRun> = new Map<string, OnRun>();

    constructor() {
        this.client = Main.Client;
        this.init();
    }

    init() {
        const runners = [
            {name: RefreshStatusOnrun.NAME, class: new RefreshStatusOnrun(this.client)},
            {name: CheckTempBan.NAME, class: new CheckTempBan(this.client)},
            {name: CheckTempMute.NAME, class: new CheckTempMute(this.client)},
            {name: RefreshServerStatus.NAME, class: new RefreshServerStatus(this.client)},
            {name: CheckGiveaway.NAME, class: new CheckGiveaway(this.client)},
            {name: CheckMcpeStats.NAME, class: new CheckMcpeStats(this.client)}
        ]

        for (const runner of runners){
            this.runners.set(runner.name, runner.class);
        }

        const sixSecondRunners = [RefreshStatusOnrun.NAME];
        setInterval(() => {

            for (const runner of sixSecondRunners){
                this.runners.get(runner).onRun();
            }
        }, 6000)

        const oneMinuteRunners = [CheckTempBan.NAME, CheckTempMute.NAME, CheckGiveaway.NAME];
        setInterval(() => {

            for (const runner of oneMinuteRunners){
                this.runners.get(runner).onRun();
            }
        }, 1000 * 60)

        const tenMinuteRunners = [RefreshServerStatus.NAME];
        setInterval(() => {

            for (const runner of tenMinuteRunners){
                this.runners.get(runner).onRun();
            }
        }, 1000 * 60 * 10 + 50)

        const tweeMinuteRunners = [CheckMcpeStats.NAME];
        setInterval(() => {

            for (const runner of tweeMinuteRunners){
                this.runners.get(runner).onRun();
            }
        }, 1000 * 60 * 3)
    }


}
