import {Command, CommandMessage, Guard, Infos} from "@typeit/discord";
import {makeEmbedMessage} from "../../../utils/message/embed.function";
import {getRepository} from "typeorm";
import {ChannelEntity} from "../../../entities/channel.entity";
import {NotBot} from "../../../utils/guards/not-bot.guard";
import {IsAdminGuard} from "../../../utils/guards/is-admin.guard";
interface TempBanArgs {
    id: string
}

export abstract class SetTicketChannel{


    @Command('ticketchannel')
    @Guard(NotBot, IsAdminGuard)
    @Infos({
        description: '`ticketchannel [id]` - Mettre la catégorie sur laquelle seront crée les tickets'
    })
    async ticketchannel(
        command: CommandMessage<TempBanArgs>
    ){
        const channelId = command.content.split(' ')[1];
        if(!channelId){
            command.reply("Veillez insérer l'id de la catégorie");
            return;
        }
        const targetChannel = command.guild.channels.cache.find(channel => channel.id === channelId);
        if(!targetChannel){
            command.reply(`La catégorie référent de l'id ${channelId} est introuvable`);
            return;
        }
        if(targetChannel.type !== 'category'){
            command.reply("Le channel sélectionné n'est pas une catégorie");
            return;
        }
        const channelRepository = getRepository(ChannelEntity);
        const lastChannel = await channelRepository.findOne({
            where: {
                reference: 'ticket_channel'
            }
        });
        if(lastChannel){
            await channelRepository.remove(lastChannel);
        }
        const channelEntity = channelRepository.create({
            reference: 'ticket_channel',
            channelId: channelId
        });
        await channelRepository.save(channelEntity);
        command.reply(makeEmbedMessage(command.author, `Les tickets vont maintenant se créer sur ${targetChannel}`));
    }
}
