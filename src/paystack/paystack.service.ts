import { Injectable } from '@nestjs/common';
import axios from 'axios';
import { ConfigService } from '@nestjs/config';

interface PaystackCreateCustomerResponse {
  data: {
    customer_code: string;
  };
}

@Injectable()
export class PaystackService {
  private readonly secretKey: string;
  private readonly baseUrl = 'https://api.paystack.co';

  constructor(private config: ConfigService) {
    this.secretKey = this.config.get<string>('PAYSTACK_SECRET_KEY') ?? '';
  }

  private get headers() {
    return {
      Authorization: `Bearer ${this.secretKey}`,
      'Content-Type': 'application/json',
    };
  }

  async createCustomer(name: string, email: string) {
    const response = await axios.post<PaystackCreateCustomerResponse>(
      `${this.baseUrl}/customer`,
      { email, first_name: name },
      { headers: this.headers },
    );

    return response.data.data.customer_code;
  }
}
