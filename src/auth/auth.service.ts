import {
  BadRequestException,
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { ApiKey } from './entities/api-key.entity';
import { Repository } from 'typeorm';
import * as crypto from 'crypto';
import * as bcrypt from 'bcrypt';
import { GenerateKeyDto } from './dto/api-key.dto';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(ApiKey) private apiKeyRepo: Repository<ApiKey>,
  ) {}
  async generateKey(
    dto: GenerateKeyDto,
  ): Promise<{ key: string; apiKey: ApiKey }> {
    const fullKey = this.generateRawKey();
    const prefix = this.extractPrefix(fullKey);
    const hashedKey = await this.hashKey(fullKey);

    const apiKey = this.apiKeyRepo.create({
      name: dto.name,
      hashedKey,
      prefix,
      scopes: dto.scopes ?? ['read'],
      expiresAt: dto.expiresAt ? new Date(dto.expiresAt) : null,
    });
    await this.apiKeyRepo.save(apiKey);
    return { key: fullKey, apiKey: apiKey };
  }

  async validateKey(key: string): Promise<ApiKey> {
    const prefix = this.extractPrefix(key);

    const apiKey = await this.apiKeyRepo.findOne({ where: { prefix } });

    if (!apiKey || !apiKey.isActive) {
      throw new UnauthorizedException('Invalid API key');
    }

    if (apiKey.expiresAt && apiKey.expiresAt < new Date()) {
      throw new UnauthorizedException('API key has expired');
    }

    const isValid = await bcrypt.compare(key, apiKey.hashedKey);
    if (!isValid) {
      throw new Error('invalid key');
    }

    apiKey.lastUsedAt = new Date();
    await this.apiKeyRepo.save(apiKey);

    return apiKey;
  }

  async revokeKey(id: string): Promise<ApiKey> {
    const apiKey = await this.apiKeyRepo.findOne({ where: { id } });

    if (!apiKey) {
      throw new NotFoundException('API key not found');
    }

    if (!apiKey.isActive) {
      throw new BadRequestException('API key is already revoked');
    }

    apiKey.isActive = false;

    return this.apiKeyRepo.save(apiKey);
  }

  // Helpers

  private generateRawKey(): string {
    const rawKey = crypto.randomBytes(32).toString('hex');
    const keyId = rawKey.substring(0, 8);
    const secret = rawKey.substring(8);
    return `bk_live_${keyId}_${secret}`;
  }

  private extractPrefix(key: string): string {
    const parts = key.split('_');
    if (parts.length < 3) {
      throw new UnauthorizedException('Invalid API key format');
    }

    return `${parts[0]}_${parts[1]}_${parts[2]}`;
  }

  private hashKey(key: string): Promise<string> {
    return bcrypt.hash(key, 10);
  }
}
