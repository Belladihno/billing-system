import {
  BeforeInsert,
  Column,
  CreateDateColumn,
  Entity,
  PrimaryColumn,
  UpdateDateColumn,
} from 'typeorm';
import { v7 as uuidv7 } from 'uuid';

@Entity('plans')
export class Plan {
  @PrimaryColumn('uuid')
  id!: string;

  @BeforeInsert()
  generateId() {
    if (!this.id) {
      this.id = uuidv7();
    }
  }

  @Column()
  name!: string;

  @Column({ type: 'text', nullable: true })
  description!: string | null;

  @Column({
    name: 'billing_interval',
    type: 'enum',
    enum: ['monthly', 'yearly'],
  })
  billingInterval!: 'monthly' | 'yearly';

  @Column({
    name: 'flat_rate',
    type: 'decimal',
    precision: 12,
    scale: 2,
    default: 0,
  })
  flatRate!: number;

  @Column({
    name: 'metered_unit_price',
    type: 'decimal',
    precision: 12,
    scale: 6,
    nullable: true,
  })
  meteredUnitPrice!: number | null;

  @Column({
    name: 'metered_metric',
    type: 'enum',
    enum: ['api_calls', 'seats', 'storage_gb'],
    nullable: true,
  })
  meteredMetric!: 'api_calls' | 'seats' | 'storage_gb' | null;

  @Column({ name: 'free_tier_limit', type: 'int', default: 0 })
  freeTierLimit!: number;

  @Column({ name: 'trial_days', type: 'int', default: 0 })
  trialDays!: number;

  @Column({ name: 'is_active', default: true })
  isActive!: boolean;

  @CreateDateColumn({
    name: 'created_at',
    type: 'timestamptz',
  })
  createdAt!: Date;

  @UpdateDateColumn({
    name: 'updated_at',
    type: 'timestamptz',
  })
  updatedAt!: Date;
}
