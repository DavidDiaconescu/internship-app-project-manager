import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateProjectTable1793976721474 implements MigrationInterface {
    name = 'CreateProjectTable1793976721474'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TYPE "public"."project_projectstatus_enum" AS ENUM('active', 'archived', 'completed')`);
        await queryRunner.query(`CREATE TABLE "project" ("projectId" SERIAL NOT NULL, "projectName" character varying NOT NULL, "projectDescription" character varying, "projectStatus" "public"."project_projectstatus_enum" NOT NULL DEFAULT 'active', "created_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), CONSTRAINT "PK_a9fd7b30180395df453f1373c28" PRIMARY KEY ("projectId"))`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE "project"`);
        await queryRunner.query(`DROP TYPE "public"."project_projectstatus_enum"`);
    }

}
