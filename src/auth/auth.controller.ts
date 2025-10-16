/* eslint-disable prettier/prettier */
// src/auth/auth.controller.ts

import { Controller, Post, UseGuards, Request } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { AuthService } from './auth.service';
import { RequestWithUser } from './interfaces/request-with-user.interface';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @UseGuards(AuthGuard('local'))
  @Post('login')
  // Cukup tambahkan underscore di depan loginDto
  async login(@Request() req: RequestWithUser) {
    return this.authService.login(req.user);
  }
}