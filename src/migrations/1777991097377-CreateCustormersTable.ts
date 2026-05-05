import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateCustormersTable1777991097377 implements MigrationInterface {
  name = 'CreateCustormersTable1777991097377';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE "customers" ("id" uuid NOT NULL, "name" character varying NOT NULL, "email" character varying NOT NULL, "paystack_customer_code" character varying, "paystack_authorization_code" character varying, "card_last4" character varying, "card_brand" character varying, "created_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updated_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), CONSTRAINT "UQ_8536b8b85c06969f84f0c098b03" UNIQUE ("email"), CONSTRAINT "UQ_5cdda7d857565ff3bde08c69238" UNIQUE ("paystack_customer_code"), CONSTRAINT "PK_133ec679a801fab5e070f73d3ea" PRIMARY KEY ("id"))`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE "customers"`);
  }
}
