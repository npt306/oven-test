import { Module } from '@nestjs/common';
import { TypeOrmModule, TypeOrmModuleOptions } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';

@Module({
  imports: [
    ConfigModule,
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: async (
        config: ConfigService,
      ): Promise<TypeOrmModuleOptions> => ({
        type: 'postgres',
        host: config.get<string>('DB_PG_HOST') ?? 'localhost',
        port: parseInt(config.get<string>('DB_PG_PORT') ?? '5432', 10),
        username: config.get<string>('DB_PG_USER') ?? 'postgres',
        password: config.get<string>('DB_PG_PASS') ?? 'postgres',
        database: config.get<string>('DB_PG_DATABASE') ?? 'postgres',
        autoLoadEntities: true,
        synchronize: (config.get<string>('DB_SYNC') ?? 'false') === 'true',
      }),
    }),
  ],
  exports: [TypeOrmModule],
})
export class DatabaseModule {}
