import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterUserDto } from './dtos/register.dto';
import { LoginUserDto } from './dtos/login.dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  async register(@Body() registerDto: RegisterUserDto){
    return this.authService.register(registerDto)
  }

  @Post('login')
  async login(@Body() loginUserDto: LoginUserDto) {
    return this.authService
  }

}
