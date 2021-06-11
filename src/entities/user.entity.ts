import {Column, CreateDateColumn, Entity, OneToMany, PrimaryColumn} from "typeorm";
import {UserWarnsEntity} from "./user-warns.entity";

@Entity('user')
export class UserEntity{

    @CreateDateColumn({
        update: false
    })
    createdAt: Date;

    @PrimaryColumn({
        unique: true,

    })
    userId: string;

    @Column({
        nullable: true,
        type: 'datetime',
        precision: 0
    })
    banTimestamp: Date;

    @Column({
        nullable: true,
        type: 'datetime'
    })
    muteTimestamp: Date;

    @OneToMany(() => UserWarnsEntity, warn => warn.user, {
        eager: true
    })
    warns: UserWarnsEntity[];
}
