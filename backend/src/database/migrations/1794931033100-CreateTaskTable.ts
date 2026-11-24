import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateTaskTable1794931033100 implements MigrationInterface {
    name = 'CreateTaskTable1794931033100'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TYPE "public"."task_taskstatus_enum" AS ENUM('to_do', 'in_progress', 'done')`);
        await queryRunner.query(`CREATE TYPE "public"."task_taskpriority_enum" AS ENUM('low', 'medium', 'high')`);
        await queryRunner.query(`CREATE TABLE "task" ("taskId" SERIAL NOT NULL, "taskName" character varying NOT NULL, "taskDescription" character varying, "taskStatus" "public"."task_taskstatus_enum" NOT NULL DEFAULT 'to_do', "taskPriority" "public"."task_taskpriority_enum" NOT NULL DEFAULT 'low', "taskDueDate" date, "projectId" integer NOT NULL, "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), CONSTRAINT "PK_c5a68aa4b5c8d38a06f8e8d4c57" PRIMARY KEY ("taskId"))`);
        await queryRunner.query(`ALTER TABLE "task" ADD CONSTRAINT "FK_3797a20ef5553ae87af126bc2fe" FOREIGN KEY ("projectId") REFERENCES "project"("projectId") ON DELETE CASCADE ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "task" DROP CONSTRAINT "FK_3797a20ef5553ae87af126bc2fe"`);
        await queryRunner.query(`DROP TABLE "task"`);
        await queryRunner.query(`DROP TYPE "public"."task_taskpriority_enum"`);
        await queryRunner.query(`DROP TYPE "public"."task_taskstatus_enum"`);
    }

}
