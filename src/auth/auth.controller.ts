import {
  Body,
  Controller,
  Delete,
  HttpCode,
  HttpStatus,
  Param,
  Post,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { GenerateKeyDto } from './dto/api-key.dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('keys')
  @HttpCode(HttpStatus.CREATED)
  async generateKey(@Body() dto: GenerateKeyDto) {
    const { key, apiKey } = await this.authService.generateKey(dto);
    return {
      key,
      id: apiKey.id,
      name: apiKey.name,
      prefix: apiKey.prefix,
      scopes: apiKey.scopes,
      expiresAt: apiKey.expiresAt,
      createdAt: apiKey.createdAt,
      message: 'Store this key securely. It will not be shown again.',
    };
  }

  @Delete('keys/:id')
  @HttpCode(HttpStatus.OK)
  async revokeKey(@Param('id') id: string) {
    await this.authService.revokeKey(id);
    return { message: 'API key revoked successfully' };
  }
}
