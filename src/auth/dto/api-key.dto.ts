import { IsArray, IsDateString, IsOptional, IsString } from 'class-validator';

export class GenerateKeyDto {
  @IsString()
  name!: string;

  @IsArray()
  @IsOptional()
  scopes?: string[];

  @IsDateString()
  @IsOptional()
  expiresAt?: string;
}
