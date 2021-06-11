import {Column, CreateDateColumn, Entity, JoinTable, ManyToOne, PrimaryGeneratedColumn} from "typeorm";
import {UserEntity} from "./user.entity";

@Entity('user-warns')
export class UserWarnsEntity{
    @PrimaryGeneratedColumn()
    id: number;

    @CreateDateColumn({
        update: false
    })
    createdAt: Date;

    @ManyToOne(() => UserEntity, user => user.warns)
    @JoinTable()
    user: UserEntity

    @Column()
    reason: string;


}
