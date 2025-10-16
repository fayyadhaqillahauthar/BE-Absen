/* eslint-disable prettier/prettier */
// src/auth/guards/roles.guard.ts

import { Injectable, CanActivate, ExecutionContext } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { ROLES_KEY } from '../decorators/roles.decorator';
import { Role } from '../../users/enums/role.enum';
import { RequestWithUser } from '../interfaces/request-with-user.interface'; // <-- 1. IMPORT INTERFACE

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const requiredRoles = this.reflector.getAllAndOverride<Role[]>(ROLES_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);

    if (!requiredRoles) {
      return true;
    }

    // 2. BERI TIPE EKSPLISIT PADA REQUEST
    const request = context.switchToHttp().getRequest<RequestWithUser>();
    const { user } = request;

    return requiredRoles.some((role) => user?.role === role);
  }
}