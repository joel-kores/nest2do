import { PartialType } from '@nestjs/mapped-types';
import { CreateUserDto } from './create-user.dto';
import { IsEmail, IsEnum, IsOptional, IsString, MaxLength, MinLength, ValidateIf } from 'class-validator';
import { Role } from '../../../generated/prisma';

export class UpdateUserDto extends PartialType(CreateUserDto) {
  @ValidateIf((o) => o.email !== undefined)
  @IsEmail()
  @MaxLength(255)
  email?: string;

  @ValidateIf((o) => o.username !== undefined)
  @IsString()
  @MinLength(3)
  @MaxLength(50)
  username?: string;

  @ValidateIf((o) => o.password !== undefined)
  @IsString()
  @MinLength(8)
  @MaxLength(100)
  password?: string;

  @IsOptional()
  @IsString()
  @MaxLength(50)
  firstName?: string;

  @IsOptional()
  @IsString()
  @MaxLength(50)
  lastName?: string;

  @IsOptional()
  @IsEnum(Role)
  role?: Role;
}
