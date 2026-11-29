import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import bcrypt from 'bcrypt';
import { UserService } from '../../users/service/user.service.js';
import { PublicUser } from '../../users/types/user.types.js';
import { RegisterDto } from '../dto/register.dto.js';
import { LoginDto } from '../dto/login.dto.js';
import { JwtPayload, LoginResponse } from '../types/auth.types.js';
import { BCRYPT_SALT_ROUNDS } from '../../common/constants/auth.constants.js';

const DUMMY_PASSWORD_HASH = bcrypt.hashSync(
  'dummy-password',
  BCRYPT_SALT_ROUNDS,
);

@Injectable()
export class AuthService {
  constructor(
    private readonly userService: UserService,
    private readonly jwtService: JwtService,
  ) {}

  async register(dto: RegisterDto): Promise<PublicUser> {
    const passwordHash = await bcrypt.hash(dto.password, BCRYPT_SALT_ROUNDS);
    return this.userService.create({
      userName: dto.userName,
      userEmail: dto.userEmail,
      passwordHash,
    });
  }

  async login(dto: LoginDto): Promise<LoginResponse> {
    const user = await this.userService.findByEmailWithPassword(dto.userEmail);
    const isPasswordValid = await bcrypt.compare(
      dto.password,
      user?.passwordHash ?? DUMMY_PASSWORD_HASH,
    );

    if (!user || !isPasswordValid) {
      throw new UnauthorizedException('Invalid email or password');
    }

    const payload: JwtPayload = { sub: user.userId, email: user.userEmail };
    return { accessToken: await this.jwtService.signAsync(payload) };
  }

  me(userId: number): Promise<PublicUser> {
    return this.userService.findOne(userId);
  }
}
