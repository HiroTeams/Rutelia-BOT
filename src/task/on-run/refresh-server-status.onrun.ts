import {OnRun} from "./on-run";
import {Client} from "@typeit/discord";
import {getRepository} from "typeorm";
import {ChannelEntity} from "../../entities/channel.entity";
// @ts-ignore
import * as config from '../../resources/config.json'
import {Guild} from "discord.js";
import {replace} from "../../utils/replacer.utils";
import {DiscordStatsManager} from "../../manager/discord-stats.manager";

export class RefreshServerStatus implements OnRun{

    public static readonly NAME = 'refresh-server-status';
    private channelRepository = getRepository(ChannelEntity);
    private guild: Guild;

    constructor(
        private client: Client,
    ) {
    }

    async onRun() {
        if(!this.guild){
            this.guild = this.client.guilds.cache.get(config.discordId) || await this.client.guilds.fetch(config.discordId);
            if(!this.guild){
                return;
            }
        }
        const statsManager = new DiscordStatsManager();
        const memberChannel = await this.channelRepository.findOne({
            reference: 'member_channel'
        });
        if(memberChannel){
            const memberGuildChannel = this.guild.channels.cache.get(memberChannel.channelId);
            if(memberGuildChannel){
                memberGuildChannel.setName(replace(config.memberChannelText, {
                    member: await statsManager.getDiscordMembers()
                }));
            }
        }
        const onlineChannel = this.channelRepository.findOne({
            reference: 'online_channel'
        });
        if(onlineChannel){
            const memberGuildChannel = this.guild.channels.cache.get(memberChannel.channelId);
            if(memberGuildChannel){
                memberGuildChannel.setName(replace(config.onlineChannelText, {
                    online_member: await statsManager.getDiscordMembers(true)
                }));
            }
        }

        const boosterChannel = this.channelRepository.findOne({
            reference: 'booster_channel'
        });
        if(boosterChannel){
            const memberGuildChannel = this.guild.channels.cache.get(memberChannel.channelId);
            if(memberGuildChannel){
                memberGuildChannel.setName(replace(config.boosterChannelText, {
                    booster: await statsManager.getBooster()
                }));
            }
        }

    }
}
