import {Command, CommandMessage, Guard, Infos} from "@typeit/discord";
import {NotBot} from "../../../utils/guards/not-bot.guard";
import {IsAdminGuard} from "../../../utils/guards/is-admin.guard";
import {getRepository} from "typeorm";
import {ChannelEntity} from "../../../entities/channel.entity";
import {makeEmbedMessage} from "../../../utils/message/embed.function";
import {DiscordStatsManager} from "../../../manager/discord-stats.manager";
import {replace} from "../../../utils/replacer.utils";
// @ts-ignore
import * as config from "../../../resources/config.json";

export abstract class SetMemberChannel{

    @Command('setmemberchannel')
    @Guard(NotBot, IsAdminGuard)
    @Infos({
        description: '`setmemberchannel [id]` - Mettre le salon qui affichera le nombre de joueurs'
    })
    async setmemberchannel(
        command: CommandMessage
    ){
        const channelId = command.content.split(' ')[1];
        if(!channelId){
            command.reply("Veillez inserer l'id du salon");
            return;
        }
        const targetChannel = command.guild.channels.cache.find(channel => channel.id === channelId);
        if(!targetChannel){
            command.reply(`Le salon référent de l'id ${channelId} est introuvable`);
            return;
        }
        const channelRepository = getRepository(ChannelEntity);
        const lastChannel = await channelRepository.findOne({
            reference: 'member_channel'
        });
        if(lastChannel){
            await channelRepository.remove(lastChannel);
        }
        await channelRepository.save(channelRepository.create({
            channelId,
            reference: 'member_channel'
        }));
        const statsManager = new DiscordStatsManager();
        targetChannel.setName(replace(config.memberChannelText, {
            member: await statsManager.getDiscordMembers()
        }));
        command.reply(makeEmbedMessage(command.author, `Le nombre de joueurs sera affiché sur ${targetChannel}`));
    }
}
