import { MigrationInterface, QueryRunner } from 'typeorm';

export class FixMeteredMetricEnum1777985380265 implements MigrationInterface {
  name = 'FixMeteredMetricEnum1777985380265';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TYPE "public"."plans_metered_metric_enum" RENAME TO "plans_metered_metric_enum_old"`,
    );
    await queryRunner.query(
      `CREATE TYPE "public"."plans_metered_metric_enum" AS ENUM('api_calls', 'seats', 'storage_gb')`,
    );
    await queryRunner.query(
      `ALTER TABLE "plans" ALTER COLUMN "metered_metric" TYPE "public"."plans_metered_metric_enum" USING "metered_metric"::"text"::"public"."plans_metered_metric_enum"`,
    );
    await queryRunner.query(
      `DROP TYPE "public"."plans_metered_metric_enum_old"`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TYPE "public"."plans_metered_metric_enum_old" AS ENUM('api calls', 'seats', 'storage gb')`,
    );
    await queryRunner.query(
      `ALTER TABLE "plans" ALTER COLUMN "metered_metric" TYPE "public"."plans_metered_metric_enum_old" USING "metered_metric"::"text"::"public"."plans_metered_metric_enum_old"`,
    );
    await queryRunner.query(`DROP TYPE "public"."plans_metered_metric_enum"`);
    await queryRunner.query(
      `ALTER TYPE "public"."plans_metered_metric_enum_old" RENAME TO "plans_metered_metric_enum"`,
    );
  }
}
