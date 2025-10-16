/* eslint-disable prettier/prettier */
// src/app.module.ts

import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { User } from './users/user.entity';
// ... import lainnya

@Module({
  imports: [
    TypeOrmModule.forRoot({
      // --- PERUBAHAN UNTUK MYSQL ---
      type: 'mysql',          // Ganti dari 'postgres' ke 'mysql'
      host: 'localhost',
      port: 3306,             // Ganti ke port default MySQL (3306)
      username: 'root',
      password: '',
      database: 'pkl',
      // -----------------------------
      entities: [User],
      synchronize: true,
    }),
     AuthModule,
    UsersModule,
    // ... modul lainnya
  ],
  // ...
})
export class AppModule {}