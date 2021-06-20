import {Command, CommandMessage, Guard, Infos} from "@typeit/discord";
import {NotBot} from "../../utils/guards/not-bot.guard";
import {getRepository} from "typeorm";
import {ChannelEntity} from "../../entities/channel.entity";
import {makeEmbedMessage} from "../../utils/message/embed.function";
import {IsAdminGuard} from "../../utils/guards/is-admin.guard";

interface setChannelArgs{
    type: string;
}
export abstract class SetChannel {
    @Command('setchannel :type')
    @Guard(NotBot, IsAdminGuard)
    @Infos({
        description: '`setchannel [join|quit] [id]` - Channel où envoyer les messages de bienvenue et de quitte'
    })
    async giveaway(
        command: CommandMessage<setChannelArgs>
    ) {
        if(!(command.args.type === 'join' || command.args.type === 'quit')){
            command.reply('Veillez insérer join ou quit')
            return;
        }
        const channelId = command.content.split(' ')[2];
        if (!channelId) {
            command.reply("Veillez insérer l'id du salon");
            return;
        }
        const targetChannel = command.guild.channels.cache.find(channel => channel.id === channelId);
        if (!targetChannel) {
            command.reply(`Le salon référent de l'id ${channelId} est introuvable`);
            return;
        }
        if (targetChannel.type !== 'text') {
            command.reply("Le channel sélectionné n'est pas un salon texte");
            return;
        }

        const channelRepository = getRepository(ChannelEntity);
        const lastChannel = await channelRepository.findOne({
            where: {
                reference: command.args.type
            }
        });
        if(lastChannel){
            await channelRepository.remove(lastChannel);
        }
        const channelEntity = channelRepository.create({
            reference: command.args.type,
            channelId: channelId
        });
        await channelRepository.save(channelEntity);
        command.reply(makeEmbedMessage(command.author, `Les messages de ${command.args.type} vont maintenant se faire sur ${targetChannel}`));
    }
}
