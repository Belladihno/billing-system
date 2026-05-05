import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  HttpStatus,
  HttpCode,
  Delete,
  UseGuards,
} from '@nestjs/common';
import { PlansService } from './plans.service';
import { CreatePlanDto } from './dto/create-plan.dto';
import { UpdatePlanDto } from './dto/update-plan.dto';
import { ApiKeyScope } from 'src/auth/decorators/api-key-scope.decorator';
import { ApiKeyGuard } from 'src/auth/guards/api-key.guard';

@UseGuards(ApiKeyGuard)
@Controller('plans')
export class PlansController {
  constructor(private readonly plansService: PlansService) {}

  @Post()
  @ApiKeyScope('write')
  @HttpCode(HttpStatus.CREATED)
  create(@Body() createPlanDto: CreatePlanDto) {
    return this.plansService.create(createPlanDto);
  }

  @Get()
  @ApiKeyScope('read')
  @HttpCode(HttpStatus.OK)
  findAll() {
    return this.plansService.findAll();
  }

  @Get(':id')
  @ApiKeyScope('read')
  @HttpCode(HttpStatus.OK)
  findOne(@Param('id') id: string) {
    return this.plansService.findOne(id);
  }

  @Patch(':id')
  @ApiKeyScope('write')
  @HttpCode(HttpStatus.OK)
  update(@Param('id') id: string, @Body() updatePlanDto: UpdatePlanDto) {
    return this.plansService.update(id, updatePlanDto);
  }

  @Delete(':id')
  @ApiKeyScope('write')
  @HttpCode(HttpStatus.OK)
  archive(@Param('id') id: string) {
    return this.plansService.archivePlan(id);
  }
}
