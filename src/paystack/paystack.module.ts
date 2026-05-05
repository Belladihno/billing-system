import { PaystackService } from './paystack.service';
import { Module } from '@nestjs/common';

@Module({
  providers: [PaystackService],
  exports: [PaystackService],
})
export class PaystackModule {}
