import { IsString } from 'class-validator';

export class SavePaymentMethodDto {
  @IsString()
  authorizationCode!: string;

  @IsString()
  cardLast4!: string;

  @IsString()
  cardBrand!: string;
}
