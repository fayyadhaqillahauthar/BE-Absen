/* eslint-disable prettier/prettier */
// src/users/dto/create-user.dto.ts

import { IsString, IsNotEmpty, IsEnum } from 'class-validator';
import { Role } from 'src/users/enums/role.enum';

export class CreateUserDto {
  @IsString({ message: 'Username harus berupa string' })
  @IsNotEmpty({ message: 'Username tidak boleh kosong' })
  username: string;

  @IsString()
  @IsNotEmpty({ message: 'Password tidak boleh kosong' })
  password: string;

  @IsEnum(Role, { message: 'Role tidak valid' })
  @IsNotEmpty({ message: 'Role tidak boleh kosong' })
  role: Role;
}