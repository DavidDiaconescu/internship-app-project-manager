import { Request } from 'express';

export type JwtPayload = {
  sub: number;
  email: string;
};

export type LoginResponse = {
  accessToken: string;
};

export type AuthenticatedRequest = Request & { user: JwtPayload };
