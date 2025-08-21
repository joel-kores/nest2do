import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { DatabaseService } from '../database/database.service';
import { UserResponseDto } from './dto/user-response.dto';
import * as bcrypt from 'bcryptjs';

@Injectable()
export class UsersService {
  constructor(private readonly databaseService: DatabaseService) {}

  async create(createUserDto: CreateUserDto) {
    const existingUser = await this.databaseService.user.findFirst({
      where: {
        OR: [
          { email: createUserDto.email },
          { username: createUserDto.username },
        ],
      },
    });

    if (existingUser) {
      throw new ConflictException('User with this email or username already exists');
    }

    const hashedPassword = await bcrypt.hash(createUserDto.password, 10)

    const user = await this.databaseService.user.create({
      data: {
        ...createUserDto,
        password: hashedPassword
      }
    });

    return this.toResponseDTO(user);
  }

  async findAll() {
    const users = await this.databaseService.user.findMany();
    return users.map(user => this.toResponseDTO(user));
  }

  async findOne(id: string) {
    const user = await this.databaseService.user.findUnique({
      where: { id }
    });

    if (!user) {
      throw new NotFoundException(`User with id ${id} not found`);
    }

    return this.toResponseDTO(user);
  }

  async update(id: string, updateUserDto: UpdateUserDto) {
    await this.findOne(id);

    if (updateUserDto.email || updateUserDto.username) {
      const conflictingUser = await this.databaseService.user.findFirst({
        where: {
          AND: [
            { id: { not: id } },
            {
              OR: [
                ...(updateUserDto.email ? [{ email: updateUserDto.email }] : []),
                ...(updateUserDto.username ? [{ username: updateUserDto.username }] : []),
              ],
            },
          ],
        },
      });

      if (conflictingUser) {
        throw new ConflictException('Email or username already taken by another user');
      }
    }

    try {
      const updatedUser = await this.databaseService.user.update({
        where: { id },
        data: updateUserDto
      });

      return this.toResponseDTO(updatedUser);
    } catch (error) {
      if (error.code === 'P2002') {
        throw new ConflictException('Email or username already exists');
      }
      throw error;
    }
  }

  async remove(id: string) {
    await this.findOne(id);

    await this.databaseService.user.delete({
      where: { id }
    });
  }

  private toResponseDTO(user: any): UserResponseDto {
    return new UserResponseDto({
      id: user.id,
      email: user.email,
      username: user.username,
      firstName: user.firstName,
      lastName: user.lastName,
      role: user.role,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    });
  }
}
