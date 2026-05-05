import {
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsPositive,
  IsString,
  Min,
} from 'class-validator';

export class CreatePlanDto {
  @IsString()
  @IsNotEmpty()
  name!: string;

  @IsString()
  @IsOptional()
  description?: string;

  @IsEnum(['monthly', 'yearly'])
  billingInterval!: 'monthly' | 'yearly';

  @IsNumber()
  @IsPositive()
  flatRate!: number;

  @IsNumber()
  @IsOptional()
  meteredUnitPrice?: number;

  @IsEnum(['api_calls', 'seats', 'storage_gb'])
  @IsOptional()
  meteredMetric?: 'api_calls' | 'seats' | 'storage_gb';

  @IsInt()
  @Min(0)
  @IsOptional()
  freeTierLimit?: number;

  @IsInt()
  @Min(0)
  @IsOptional()
  trialDays?: number;
}
