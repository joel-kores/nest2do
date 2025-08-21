import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { DatabaseService } from '../database/database.service';
import { UserEntity } from './entities/user.entity';
import { UserResponseDto } from './dto/user-response.dto';

@Injectable()
export class UsersService {
  constructor(private readonly databaseService: DatabaseService){}

  create(createUserDto: CreateUserDto) {
    return 'This action adds a new user';
  }

  async findAll() {
    const users = await this.databaseService.user.findMany();
    return users.map(user => this.toResponseDTO(new UserEntity({
      ...user,
      firstName: user.firstName ?? undefined,
      lastName: user.lastName ?? undefined,
    })));
  }

  async findOne(id: string) {
    const user = await this.databaseService.user.findUnique({
      where: {
        id
      }
    })
    if (!user){
      throw new NotFoundException(`User with id ${id} not found`);
    };
    const userEntity = new UserEntity({
      ...user,
      firstName: user.firstName ?? undefined,
      lastName: user.lastName ?? undefined,
    });

    return this.toResponseDTO(userEntity)
  }

  update(id: number, updateUserDto: UpdateUserDto) {
    return `This action updates a #${id} user`;
  }

  remove(id: number) {
    return `This action removes a #${id} user`;
  }

  protected toResponseDTO(user: UserEntity): UserResponseDto {
    return new UserResponseDto({
      id: user.id,
      email: user.email,
      username: user.username,
      firstName: user.firstName,
      lastName: user.lastName,
      role: user.role,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    })
  }
}
