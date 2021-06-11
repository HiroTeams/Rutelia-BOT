import {Column, Entity, PrimaryGeneratedColumn} from "typeorm";

@Entity('giveaway')
export class GiveawayEntity{
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    ownerId: string;

    @Column()
    channelId: string;

    @Column()
    messageId: string;

    @Column()
    description: string;

    @Column()
    winnerQuantity: number;

    @Column({
        type: 'datetime'
    })
    endTimestamp: Date;
}
