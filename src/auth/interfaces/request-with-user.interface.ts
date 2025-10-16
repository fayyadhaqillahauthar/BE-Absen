/* eslint-disable prettier/prettier */
// src/auth/interfaces/request-with-user.interface.ts

import { Request } from 'express';
import { User } from '../../users/user.entity';

// Kita gabungkan tipe Request bawaan express dengan properti 'user' kita
export interface RequestWithUser extends Request {
  user: User;
}