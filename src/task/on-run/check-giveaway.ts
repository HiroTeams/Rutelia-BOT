import {OnRun} from "./on-run";
import {Client} from "@typeit/discord";
import {createQueryBuilder, getRepository, Repository} from "typeorm";
// @ts-ignore
import * as config from '../../resources/config.json'
import {GiveawayEntity} from "../../entities/giveaway.entity";
import {TextChannel} from "discord.js";
import {makeEmbedMessage} from "../../utils/message/embed.function";

export class CheckGiveaway implements OnRun{
    public static readonly NAME = 'check-giveaway';

    private giveawayEntity: Repository<GiveawayEntity> = getRepository(GiveawayEntity);

    constructor(
        private client: Client
    ) {}

    async onRun() {


        const endGiveway = await createQueryBuilder(GiveawayEntity, 'giveaway')
            .where('Datetime(giveaway.endTimestamp) < Datetime(:time)', {time: new Date().toISOString()})
            .getMany();

        const guild = await this.client.guilds.fetch(config.discordId);
        if(!guild) return;
        for (const giveaway of endGiveway){
            const channel = guild.channels.cache.get(giveaway.channelId);
            if(channel instanceof TextChannel){
                const message = channel.messages.cache.get(giveaway.messageId) || await channel.messages.fetch(giveaway.messageId);

                if(message){

                    var messageReaction = message.reactions.cache.get('🔥').users.cache.filter(user => !user.bot).array();
                    messageReaction = this.shuffle(messageReaction);
                    const winners = messageReaction.splice(0, giveaway.winnerQuantity);
                    var clientAuthor = message.author;
                    await message.delete();
                    const author = guild.members.cache.get(giveaway.ownerId) || await guild.members.fetch(giveaway.ownerId);
                    const authorUser = (author && author.user) || clientAuthor;
                    channel.send('@everyone', makeEmbedMessage(authorUser, `🔥 __**Giveaway**__ **[FIN]**\n\n**Description:** ${giveaway.description}\n**Gagnant(s):** \n${winners.map((user) => {
                        return `<@${user.id}>\n`;
                    }).join("\n")}\n\n**Merci à tous d'avoir participer !**`))
                }
            }
            await this.giveawayEntity.remove(giveaway);
        }
    }

    shuffle(a) {
        var j, x, i;
        for (i = a.length - 1; i > 0; i--) {
            j = Math.floor(Math.random() * (i + 1));
            x = a[i];
            a[i] = a[j];
            a[j] = x;
        }
        return a;
    }
}
