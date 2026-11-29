import { Module } from '@nestjs/common';
import { APP_GUARD } from '@nestjs/core';
import { JwtModule } from '@nestjs/jwt';
import { JwtAuthGuard } from './guards/jwt-auth.guard.js';
import { AuthController } from './controller/auth.controller.js';
import { AuthService } from './service/auth.service.js';
import { UserModule } from '../users/user.module.js';
import {
  requiredPositiveIntegerEnv,
  requiredSecretEnv,
} from '../common/config/env.js';
import { JWT_SECRET_MIN_LENGTH } from '../common/constants/auth.constants.js';

@Module({
  imports: [
    UserModule,
    JwtModule.registerAsync({
      useFactory: () => ({
        secret: requiredSecretEnv('JWT_SECRET', JWT_SECRET_MIN_LENGTH),
        signOptions: {
          expiresIn: requiredPositiveIntegerEnv('JWT_EXPIRES_IN_SECONDS'),
        },
      }),
    }),
  ],
  controllers: [AuthController],
  providers: [AuthService, { provide: APP_GUARD, useClass: JwtAuthGuard }],
})
export class AuthModule {}
