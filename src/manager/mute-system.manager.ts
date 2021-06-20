import {Channel, Guild, GuildChannel, Role} from "discord.js";

export class MuteSystemManager{

    constructor(
        private guild: Guild
    ) {
    }


    async getMuteRole(){
        var muteRole = this.guild.roles.cache.find(role => role.name === 'mute');
        if (!muteRole) {
            muteRole = await this.createMuteRole();
        }
        return muteRole;
    }

    private async createMuteRole(): Promise<Role>{
        const muteRole = await this.guild.roles.create({
            data: {
                color: "DEFAULT",
                name: 'mute'
            }
        });
        this.guild.channels.cache.forEach(channel => {
            if (channel.type === 'text') {
                channel.overwritePermissions([
                    {
                        id: muteRole.id,
                        deny: ['SEND_MESSAGES']
                    }
                ]);
            }
        })
        return muteRole;
    }

    async addDenySendMessageToChannel(channel: GuildChannel){
        await channel.overwritePermissions([
            {
                id: (await this.getMuteRole()).id,
                deny: ['SEND_MESSAGES']
            },
            ...channel.permissionOverwrites.array()
        ]);
    }
}
