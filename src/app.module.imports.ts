import { ConfigModule } from '@nestjs/config';
import { AuthModule } from './auth/auth.module';
import { PostgresConfigService } from './config/postgres.config.service';
import { UsersModule } from './users/users.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { LogsModule } from './log/logs.module';
import { LogEntity } from './log/log.entity';

export const imports = [
  AuthModule,
  UsersModule,
  ConfigModule.forRoot({
    isGlobal: true,
    envFilePath: '.env',
  }),
  TypeOrmModule.forRootAsync({
    useClass: PostgresConfigService,
    inject: [PostgresConfigService],
  }),
  LogsModule,
  TypeOrmModule.forFeature([LogEntity]),
];
