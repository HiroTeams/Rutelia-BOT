import {Discord, On} from "@typeit/discord";
import {TicketManager} from "../manager/ticket.manager";
import {Message, MessageReaction, User} from "discord.js";

@Discord()
export abstract class OnTicket {
    private ticketManager: TicketManager;

    constructor() {
        this.ticketManager = new TicketManager();
    }
    @On('ready')
    onReady(){
        this.ticketManager.loadMessage();
    }

    @On('messageReactionAdd')
    onReaction([reactionMessage, user]: [MessageReaction, User]) {
        if(user.bot) return;
        this.ticketManager.createTicket(reactionMessage.message, user);
    }

    @On('messageDelete')
    onRemoveTicketMessage([message]: [Message]){
        this.ticketManager.removeTicketMessage(message);
    }
}
