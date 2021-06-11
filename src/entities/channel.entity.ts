import {Column, Entity, PrimaryGeneratedColumn} from "typeorm";

@Entity('channel')
export class ChannelEntity{

    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    reference: string;

    @Column()
    channelId: string;
}
