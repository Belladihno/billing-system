import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateCustomerDto } from './dto/create-customer.dto';
import { UpdateCustomerDto } from './dto/update-customer.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Customer } from './entities/customer.entity';
import { Repository } from 'typeorm';
import { PaystackService } from '../paystack/paystack.service';
import { SavePaymentMethodDto } from './dto/save-payment-method.dto';

@Injectable()
export class CustomersService {
  constructor(
    @InjectRepository(Customer) private customerRepo: Repository<Customer>,
    private paystackService: PaystackService,
  ) {}

  async create(dto: CreateCustomerDto): Promise<Customer> {
    const existingCustomer = await this.customerRepo.findOne({
      where: { email: dto.email },
    });
    if (existingCustomer) {
      throw new ConflictException('Customer with this email already exists');
    }

    const payStackCustomerCode = await this.paystackService.createCustomer(
      dto.name,
      dto.email,
    );

    const customer = this.customerRepo.create({
      name: dto.name,
      email: dto.email,
      paystackCustomerCode: payStackCustomerCode,
    });

    return this.customerRepo.save(customer);
  }

  async findAll(): Promise<Customer[]> {
    return this.customerRepo.find();
  }

  async findOne(id: string): Promise<Customer> {
    const existingCustomer = await this.customerRepo.findOne({
      where: { id },
    });

    if (!existingCustomer)
      throw new NotFoundException(`Customer with ID ${id} not found`);

    return existingCustomer;
  }

  async update(id: string, dto: UpdateCustomerDto): Promise<Customer> {
    const existingCustomer = await this.customerRepo.findOne({
      where: { id },
    });

    if (!existingCustomer)
      throw new NotFoundException(`Customer with ID ${id} not found`);

    await this.customerRepo.update(id, dto);

    const updatedCustomer = await this.customerRepo.findOne({
      where: { id },
    });

    if (!updatedCustomer) {
      throw new NotFoundException(
        `Customer with ID ${id} not found after update`,
      );
    }

    return updatedCustomer;
  }

  async savePaymentMethod(
    id: string,
    dto: SavePaymentMethodDto,
  ): Promise<Customer> {
    const customer = await this.customerRepo.findOne({ where: { id } });
    if (!customer)
      throw new NotFoundException(`Customer with ID ${id} not found`);

    customer.paystackAuthorizationCode = dto.authorizationCode;
    customer.cardBrand = dto.cardLast4;
    customer.cardBrand = dto.cardBrand;

    return this.customerRepo.save(customer);
  }
}
