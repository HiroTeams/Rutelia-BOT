import {getRepository, Repository} from "typeorm";
import {MessageEntity} from "../entities/message.entity.";
import {ChannelEntity} from "../entities/channel.entity";
import {Message, TextChannel, User} from "discord.js";
// @ts-ignore
import * as config from '../resources/config.json';
import {Main} from "../Main";
import {makeEmbedMessage} from "../utils/message/embed.function";

export class TicketManager {

    private channelRepository: Repository<ChannelEntity>;
    private messageRepository: Repository<MessageEntity>;

    constructor() {
        this.messageRepository = getRepository(MessageEntity);
        this.channelRepository = getRepository(ChannelEntity);
    }

    async loadMessage() {
        const ticketEntities = await this.messageRepository.find({
            where: {
                reference: 'ticket',
            }
        });
        for (const ticketEntity of ticketEntities) {
            var channel;
            try {
                channel = await Main.Client.channels.fetch(ticketEntity.channelId);
            } catch (e) {

            }
            if (!channel) continue;
            if (channel instanceof TextChannel) {
                await channel.messages.fetch();
            }
        }
    }

    async createTicket(message: Message, user: User) {
        const isTicketMessage = await this.messageRepository.findOne({
            where: {
                reference: 'ticket',
                messageId: message.id,
                channelId: message.channel.id
            }
        });
        if (!isTicketMessage) return;
        await this.createTicketChannel(message, user);
        for (const messageReaction of message.reactions.cache.array()) {
            messageReaction.users.remove(user)
        }
    }

    private async createTicketChannel(message: Message, user: User) {
        const channel = await this.channelRepository.findOne({
            where: {
                reference: 'ticket_channel'
            }
        });
        const guild = message.guild;
        if (guild.channels.cache.find(channel => channel.name === `Ticket-${user.username}`.toLowerCase())) return;
        const targetChannel = guild.channels.cache.find(guildChannel => guildChannel.id === channel.channelId);
        const defaultPermissions = [
            {
                id: guild.roles.everyone,
                deny: "VIEW_CHANNEL"
            },
            {
                type: "role",
                id: config.staffRoleId,
                allow: ["VIEW_CHANNEL", "SEND_MESSAGES"]
            },
            {
                id: user.id,
                allow: ["VIEW_CHANNEL", "SEND_MESSAGES"]
            }
        ];
        if (channel) {
            var ticketChannel: TextChannel = await guild.channels.create(`Ticket-${user.username}`, {
                type: 'text',
                parent: targetChannel,
                // @ts-ignore
                permissionOverwrites: defaultPermissions
            });
        } else {
            var ticketChannel: TextChannel = await guild.channels.create(`Ticket-${user.username}`, {
                type: 'text',
                // @ts-ignore
                permissionOverwrites: defaultPermissions
            });
        }
        ticketChannel.send(user, makeEmbedMessage(Main.Client.user, `Hey ${user}\n\nDécris nous ton probléme avec le plus de détails possible pour un service plus éfficace !\n\nQuand ton problème sera résolu, merci de ` + config.prefix + " `close` pour fermer le ticket"))
    }

    async removeTicketMessage(message: Message) {
        const targetMessage = await this.messageRepository.findOne({
            messageId: message.id
        })
        if (!targetMessage) return;
        this.messageRepository.remove(targetMessage);
    }
}
