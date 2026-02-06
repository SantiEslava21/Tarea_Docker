import { Module, Global } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import type { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { ConfigModule, ConfigType } from '@nestjs/config';
import config from '../config';

/* eslint-disable @typescript-eslint/no-unsafe-call */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */

@Global()
@Module({
  imports: [
    ConfigModule.forFeature(config),
    TypeOrmModule.forRootAsync({
      inject: [config.KEY],
      useFactory: (
        cfg: ConfigType<typeof config>,
      ): TypeOrmModuleOptions => {
        const { host, port, user, password, name } = cfg.dataBase;

        return {
          type: 'postgres',
          host,
          port,
          username: user,
          password,
          database: name,
          autoLoadEntities: true,
          synchronize: true,
        };
      },
    }),
  ],
})
export class DatabaseModule {}
