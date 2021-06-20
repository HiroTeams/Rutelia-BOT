import {Client} from "@typeit/discord";
import {createConnection} from "typeorm";
import {UserEntity} from "./entities/user.entity";
import {UserWarnsEntity} from "./entities/user-warns.entity";
import {ChannelEntity} from "./entities/channel.entity";
import {MessageEntity} from "./entities/message.entity.";
// @ts-ignore
import * as config from './resources/config.json';
import {GiveawayEntity} from "./entities/giveaway.entity";
import * as dotenv from 'dotenv';

dotenv.config();

export class Main {


    private static _client: Client;

    static get Client(): Client {
        return this._client;
    }

    // @ts-ignore
    static async start(): void {
        this._client = new Client();
        await createConnection({
            type: "sqlite",
            database: `${__dirname}/../database/bot.db`,
            entities: [UserEntity, UserWarnsEntity, ChannelEntity, MessageEntity, GiveawayEntity],
            synchronize: true,
        });
        console.info('[INFO] Connexion établi avec la base donnée')
        const classes = [
            `${__dirname}/discords/*.js`,
            `${__dirname}/events/*.js`
        ];
        if (process.env.MODE === 'build') {
            classes.push(`${__dirname}/discords/*.ts`, `${__dirname}/events/*.ts`,);
        }
        this._client.login(
            config.token,
            ...classes
        );
    }

}

Main.start();
