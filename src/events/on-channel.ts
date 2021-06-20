import {Discord, On} from "@typeit/discord";
import {GuildChannel} from "discord.js";
import {MuteSystemManager} from "../manager/mute-system.manager";

@Discord()
export abstract class OnChannel{
    @On('channelCreate')
    onChannelCreation([channel]: [GuildChannel]){
        if (channel.type === 'text') {
            const muteManager = new MuteSystemManager(channel.guild);
            muteManager.addDenySendMessageToChannel(channel);
        }
    }
}
