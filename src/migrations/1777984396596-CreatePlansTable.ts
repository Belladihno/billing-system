import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreatePlansTable1777984396596 implements MigrationInterface {
  name = 'CreatePlansTable1777984396596';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TYPE "public"."plans_billing_interval_enum" AS ENUM('monthly', 'yearly')`,
    );
    await queryRunner.query(
      `CREATE TYPE "public"."plans_metered_metric_enum" AS ENUM('api calls', 'seats', 'storage gb')`,
    );
    await queryRunner.query(
      `CREATE TABLE "plans" ("id" uuid NOT NULL, "name" character varying NOT NULL, "description" text, "billing_interval" "public"."plans_billing_interval_enum" NOT NULL, "flat_rate" numeric(12,2) NOT NULL DEFAULT '0', "metered_unit_price" numeric(12,6), "metered_metric" "public"."plans_metered_metric_enum", "free_tier_limit" integer NOT NULL DEFAULT '0', "trial_days" integer NOT NULL DEFAULT '0', "is_active" boolean NOT NULL DEFAULT true, "created_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updated_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), CONSTRAINT "PK_3720521a81c7c24fe9b7202ba61" PRIMARY KEY ("id"))`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE "plans"`);
    await queryRunner.query(`DROP TYPE "public"."plans_metered_metric_enum"`);
    await queryRunner.query(`DROP TYPE "public"."plans_billing_interval_enum"`);
  }
}
