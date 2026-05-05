import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  HttpCode,
  HttpStatus,
  UseGuards,
} from '@nestjs/common';
import { CustomersService } from './customers.service';
import { CreateCustomerDto } from './dto/create-customer.dto';
import { UpdateCustomerDto } from './dto/update-customer.dto';
import { SavePaymentMethodDto } from './dto/save-payment-method.dto';
import { ApiKeyGuard } from 'src/auth/guards/api-key.guard';
import { ApiKeyScope } from 'src/auth/decorators/api-key-scope.decorator';

@UseGuards(ApiKeyGuard)
@Controller('customers')
export class CustomersController {
  constructor(private readonly customersService: CustomersService) {}

  @Post()
  @ApiKeyScope('write')
  @HttpCode(HttpStatus.CREATED)
  create(@Body() createCustomerDto: CreateCustomerDto) {
    return this.customersService.create(createCustomerDto);
  }

  @Get()
  @ApiKeyScope('read')
  @HttpCode(HttpStatus.OK)
  findAll() {
    return this.customersService.findAll();
  }

  @Get(':id')
  @ApiKeyScope('read')
  @HttpCode(HttpStatus.OK)
  findOne(@Param('id') id: string) {
    return this.customersService.findOne(id);
  }

  @Patch(':id')
  @ApiKeyScope('write')
  @HttpCode(HttpStatus.OK)
  update(
    @Param('id') id: string,
    @Body() updateCustomerDto: UpdateCustomerDto,
  ) {
    return this.customersService.update(id, updateCustomerDto);
  }

  @Post(':id/payment-method')
  @ApiKeyScope('write')
  @HttpCode(HttpStatus.OK)
  savePaymentMethod(
    @Param('id') id: string,
    @Body() savePaymentMethodDto: SavePaymentMethodDto,
  ) {
    return this.customersService.savePaymentMethod(id, savePaymentMethodDto);
  }
}
