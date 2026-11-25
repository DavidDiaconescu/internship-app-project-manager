import { MigrationInterface, QueryRunner } from "typeorm";

export class ChangeLabelColorToEnum1795596796533 implements MigrationInterface {
    name = 'ChangeLabelColorToEnum1795596796533'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "label" DROP COLUMN "labelColor"`);
        await queryRunner.query(`CREATE TYPE "public"."label_labelcolor_enum" AS ENUM('#EF4444', '#F97316', '#F59E0B', '#EAB308', '#84CC16', '#22C55E', '#10B981', '#14B8A6', '#06B6D4', '#0EA5E9', '#3B82F6', '#6366F1', '#8B5CF6', '#A855F7', '#EC4899')`);
        await queryRunner.query(`ALTER TABLE "label" ADD "labelColor" "public"."label_labelcolor_enum" NOT NULL DEFAULT '#3B82F6'`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "label" DROP COLUMN "labelColor"`);
        await queryRunner.query(`DROP TYPE "public"."label_labelcolor_enum"`);
        await queryRunner.query(`ALTER TABLE "label" ADD "labelColor" character varying(7) NOT NULL DEFAULT '#3B82F6'`);
    }

}
