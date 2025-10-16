/* eslint-disable prettier/prettier */
// src/auth/auth.service.ts

import { Injectable } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { User } from '../users/user.entity';

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
  ) {}

  async validateUser(username: string, pass: string): Promise<any> {
    const user = await this.usersService.findOneForAuth(username);

    if (user && (await bcrypt.compare(pass, user.password))) {
      // ==========================================================
      // PERBAIKAN FINAL: Buat objek baru secara manual
      // Ini adalah cara paling aman untuk menghindari semua jenis eror
      // linter dan TypeScript yang ketat.
      const result = {
        id: user.id,
        username: user.username,
        role: user.role,
      };
      return result;
      // ==========================================================
    }
    
    return null;
  }

  login(user: Omit<User, 'password'>) {
    const payload = { username: user.username, sub: user.id, role: user.role };
    return {
      message: 'Login berhasil!',
      access_token: this.jwtService.sign(payload),
    };
  }
}