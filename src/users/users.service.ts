/* eslint-disable prettier/prettier */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable prettier/prettier */
// src/users/users.service.ts

import { Injectable, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './user.entity';
import { CreateUserDto } from 'src/auth/dto/create-user.dto';
@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
  ) {}

  // PERBAIKAN 1: Mengubah return type menjadi Promise<User | null> agar sesuai
  async findOneForAuth(username: string): Promise<User | null> {
    return this.usersRepository
      .createQueryBuilder('user')
      .where('user.username = :username', { username })
      .addSelect('user.password')
      .getOne(); // getOne() mengembalikan Entity | null
  }

  // src/users/users.service.ts

  async create(createUserDto: CreateUserDto): Promise<Omit<User, 'password'>> {
    const existingUser = await this.usersRepository.findOne({
      where: { username: createUserDto.username },
    });

    if (existingUser) {
      throw new ConflictException('Username sudah digunakan');
    }

    const user = this.usersRepository.create(createUserDto);
    const savedUser = await this.usersRepository.save(user);

    // =====================================================================
    // SOLUSI FINAL: Gunakan 'delete' dengan casting 'any'
    // Ini menyelesaikan eror linter (karena tidak ada variabel tak terpakai)
    // dan eror TypeScript (karena 'any' mem-bypass cek tipe & method 'hashPassword' tetap ada)
    delete (savedUser as any).password;
    // =====================================================================

    return savedUser;
  }
}