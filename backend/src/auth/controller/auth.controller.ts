import { Body, Controller, Get, HttpCode, Post } from '@nestjs/common';
import { Throttle } from '@nestjs/throttler';
import { AuthService } from '../service/auth.service.js';
import { RegisterDto } from '../dto/register.dto.js';
import { LoginDto } from '../dto/login.dto.js';
import type { LoginResponse } from '../types/auth.types.js';
import { Public } from '../decorators/public.decorator.js';
import { CurrentUserId } from '../decorators/current-user-id.decorator.js';
import { PublicUser } from '../../users/types/user.types.js';
import {
  AUTH_RATE_LIMIT,
  RATE_LIMIT_TTL_MS,
} from '../../common/constants/rate-limit.constants.js';

const AUTH_THROTTLE = {
  default: { limit: AUTH_RATE_LIMIT, ttl: RATE_LIMIT_TTL_MS },
};

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  // example: POST /auth/register
  @Public()
  @Throttle(AUTH_THROTTLE)
  @Post('register')
  register(@Body() registerDto: RegisterDto): Promise<PublicUser> {
    return this.authService.register(registerDto);
  }

  // example: POST /auth/login
  @Public()
  @Throttle(AUTH_THROTTLE)
  @Post('login')
  @HttpCode(200)
  login(@Body() loginDto: LoginDto): Promise<LoginResponse> {
    return this.authService.login(loginDto);
  }

  // example: GET /auth/me
  @Get('me')
  me(@CurrentUserId() currentUserId: number): Promise<PublicUser> {
    return this.authService.me(currentUserId);
  }
}
