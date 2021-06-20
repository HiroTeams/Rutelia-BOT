import {Command, CommandMessage, Guard, Infos} from "@typeit/discord";
import {mustInsertTime, mustInsertValidTime} from "../../utils/expections/message.error";
import {convertStringTime} from "../../utils/time/convert-time.utils";
import {getRepository} from "typeorm";
import {GiveawayEntity} from "../../entities/giveaway.entity";
import {makeEmbedMessage} from "../../utils/message/embed.function";
import * as dateFormat  from 'dateformat';
import {NotBot} from "../../utils/guards/not-bot.guard";
import {isRole} from "../../utils/guards/is-role.guard";
// @ts-ignore
import * as config from "../../resources/config.json";

interface GiveawayArgs {
    winner: number;
    time: string;
}

export abstract class GiveawayCommand{
    @Command('giveaway :time :winner')
    @Guard(NotBot, isRole(config.staffRoleId))
    @Infos({
        description: '`giveaway [1w, 4d, 10h, 20m,...] [winner] [description]` - Commencer un giveaway'
    })
    async giveaway(
        command: CommandMessage<GiveawayArgs>
    ){
        if(!command.args.winner) return command.reply('Tu dois inserer le nombre de gagnant');
        if(isNaN(Number(command.args.winner))) return command.reply('Tu dois inserer un nombre pour le nombre de gagnant');
        if(!command.args.time) return mustInsertTime(command);
        const timeToGiveaway = convertStringTime(command.args.time);
        if(!timeToGiveaway) return mustInsertValidTime(command);
        const timeToEndGiveaway = new Date(Date.now() + timeToGiveaway);
        const description = command.content.split(' ').splice(3).join(' ');
        const message = await command.reply('@everyone',makeEmbedMessage(command.author, `🔥 __**Giveaway**__\n\n**Description:** ${description}\n**Nombre de gagnant(s):** ${command.args.winner}\n\n**Fin**: __${dateFormat(timeToEndGiveaway, "HH:MM dd/mm/yyyy")}__`))
        const giveawayRepository = getRepository(GiveawayEntity);
        await giveawayRepository.save(giveawayRepository.create({
            channelId: command.channel.id,
            description: description,
            messageId: message.id,
            ownerId: command.author.id,
            winnerQuantity: command.args.winner,
            endTimestamp: timeToEndGiveaway
        }));
        message.react('🔥');
    }
}
