import { Injectable } from '@nestjs/common';
import { DatabaseService } from '../database/database.service';
import { RegisterUserDto } from './dtos/register.dto';
import { UsersService } from '../users/users.service';
import * as bcrypt from 'bcryptjs';
import { Role } from '../../generated/prisma';

@Injectable()
export class AuthService {
  constructor(private readonly databaseService: DatabaseService, private readonly userService: UsersService){}

  async register(registerUserDto: RegisterUserDto){
    const hashedPassword = await bcrypt.hash(registerUserDto.password, 10)
    const user = await this.databaseService.user.create({
      data: {
        ...registerUserDto,
        password: hashedPassword,
        role: Role.USER
      }
    })

    return user
  }
}
