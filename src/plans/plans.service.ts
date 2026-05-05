import { Injectable, NotFoundException } from '@nestjs/common';
import { CreatePlanDto } from './dto/create-plan.dto';
import { UpdatePlanDto } from './dto/update-plan.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Plan } from './entities/plan.entity';
import { Repository } from 'typeorm';

@Injectable()
export class PlansService {
  constructor(@InjectRepository(Plan) private plansRepo: Repository<Plan>) {}

  async create(createPlanDto: CreatePlanDto): Promise<Plan> {
    const plan = this.plansRepo.create(createPlanDto);
    return this.plansRepo.save(plan);
  }

  async findAll(): Promise<Plan[]> {
    const plans = await this.plansRepo.find({ where: { isActive: true } });
    return plans;
  }

  async findOne(id: string): Promise<Plan> {
    const plan = await this.plansRepo.findOne({
      where: { id, isActive: true },
    });
    if (!plan) {
      throw new NotFoundException(`Plan with ID ${id} not found`);
    }

    return plan;
  }

  async update(id: string, updatePlanDto: UpdatePlanDto): Promise<Plan> {
    const existingPlan = await this.plansRepo.findOne({
      where: { id, isActive: true },
    });
    if (!existingPlan) {
      throw new NotFoundException(`Plan with ID ${id} not found`);
    }

    await this.plansRepo.update(id, updatePlanDto);

    const updatedPlan = await this.plansRepo.findOne({
      where: { id },
    });

    if (!updatedPlan) {
      throw new NotFoundException(`Plan with ID ${id} not found after update`);
    }

    return updatedPlan;
  }

  async archivePlan(id: string): Promise<Plan> {
    const existingPlan = await this.plansRepo.findOne({
      where: { id, isActive: true },
    });
    if (!existingPlan) {
      throw new NotFoundException(`Plan with ID ${id} not found`);
    }

    existingPlan.isActive = false;

    return this.plansRepo.save(existingPlan);
  }
}
