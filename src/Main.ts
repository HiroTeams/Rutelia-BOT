import { Client } from "@typeit/discord";
import {createConnection} from "typeorm";
import {UserEntity} from "./entities/user.entity";
import {UserWarnsEntity} from "./entities/user-warns.entity";
import {ChannelEntity} from "./entities/channel.entity";
import {MessageEntity} from "./entities/message.entity.";
// @ts-ignore
import * as config from './resources/config.json';
import {GiveawayEntity} from "./entities/giveaway.entity";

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
    this._client.login(
      config.token,
      `${__dirname}/discords/*.ts`,
      `${__dirname}/discords/*.js`,
      `${__dirname}/events/*.ts`,
      `${__dirname}/events/*.js`,
    );
  }

}

Main.start();
