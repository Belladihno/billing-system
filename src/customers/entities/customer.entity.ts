import {
  BeforeInsert,
  Column,
  CreateDateColumn,
  Entity,
  PrimaryColumn,
  UpdateDateColumn,
} from 'typeorm';
import { v7 as uuidv7 } from 'uuid';

@Entity('customers')
export class Customer {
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

  @Column({ unique: true })
  email!: string;

  @Column({
    name: 'paystack_customer_code',
    type: 'varchar',
    unique: true,
    nullable: true,
  })
  paystackCustomerCode!: string | null;

  @Column({
    name: 'paystack_authorization_code',
    type: 'varchar',
    nullable: true,
  })
  paystackAuthorizationCode!: string | null;

  @Column({ name: 'card_last4', type: 'varchar', nullable: true })
  cardLast4!: string | null;

  @Column({ name: 'card_brand', type: 'varchar', nullable: true })
  cardBrand!: string | null;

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
