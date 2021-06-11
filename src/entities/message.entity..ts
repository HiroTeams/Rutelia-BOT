import {Column, Entity, PrimaryGeneratedColumn} from "typeorm";

@Entity('message')
export class MessageEntity{
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    reference: string;

    @Column()
    channelId: string;

    @Column()
    messageId: string;
}
