import {Client} from "@typeit/discord";
import {Main} from "../Main";
// @ts-ignore
import * as config from '../resources/config.json'

export class DiscordStatsManager{
    private client: Client;

    constructor() {
        this.client = Main.Client;
    }

    async getDiscordMembers(isOnlineMember: boolean = false): Promise<number>{
        var quantityUsers = 0;
        const guild = this.client.guilds.cache.get(config.discordId) || await this.client.guilds.fetch(config.discordId);
        if(guild){
            var members = guild.members;
            if(isOnlineMember){
                quantityUsers = members.cache.filter(member => member.presence.status != "offline").size;
            } else {
                quantityUsers = members.cache.size;
            }
        }
        return quantityUsers;
    }

    async getBooster(){
        const guild = this.client.guilds.cache.get(config.discordId) || await this.client.guilds.fetch(config.discordId);
        const members = await guild.members.fetch();
        const boosters = members.filter(m => !!m.premiumSinceTimestamp).size;
        return boosters;
    }
}
