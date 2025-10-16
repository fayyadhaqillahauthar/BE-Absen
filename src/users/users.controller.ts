/* eslint-disable prettier/prettier */
// src/users/users.controller.ts

import { Controller, Post, Body } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from 'src/auth/dto/create-user.dto';

@Controller('users') // <-- Path utama harus 'users'
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post() // <-- Method POST tanpa path tambahan
  create(@Body() createUserDto: CreateUserDto) {
    return this.usersService.create(createUserDto);
  }
}