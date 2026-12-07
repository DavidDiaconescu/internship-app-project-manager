import { MigrationInterface, QueryRunner } from "typeorm";

export class AddWorkTracking1796656050133 implements MigrationInterface {
    name = 'AddWorkTracking1796656050133'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TYPE "public"."taskStatusChange_fromstatus_enum" AS ENUM('to_do', 'in_progress', 'done')`);
        await queryRunner.query(`CREATE TYPE "public"."taskStatusChange_tostatus_enum" AS ENUM('to_do', 'in_progress', 'done')`);
        await queryRunner.query(`CREATE TABLE "taskStatusChange" ("statusChangeId" SERIAL NOT NULL, "taskId" integer NOT NULL, "fromStatus" "public"."taskStatusChange_fromstatus_enum", "toStatus" "public"."taskStatusChange_tostatus_enum" NOT NULL, "changedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "userId" integer, CONSTRAINT "PK_b09ccace48fd56ef3e3b0d4e406" PRIMARY KEY ("statusChangeId"))`);
        await queryRunner.query(`CREATE INDEX "IDX_5d27f6b37b35dab665f1f37362" ON "taskStatusChange"  ("taskId") `);
        await queryRunner.query(`CREATE TABLE "workSession" ("sessionId" SERIAL NOT NULL, "taskId" integer NOT NULL, "userId" integer NOT NULL, "startedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "endedAt" TIMESTAMP WITH TIME ZONE, "note" character varying(500), CONSTRAINT "PK_1bf2307dfe7873ebcc23889f269" PRIMARY KEY ("sessionId"))`);
        await queryRunner.query(`CREATE INDEX "IDX_2d3e6e3f24bf299fd49239d12e" ON "workSession"  ("taskId") `);
        await queryRunner.query(`CREATE INDEX "IDX_38de45bdcda26ef0df6013fc56" ON "workSession"  ("userId") `);
        await queryRunner.query(`CREATE UNIQUE INDEX "IDX_ee03d3cef7f48f36914998de43" ON "workSession"  ("userId") WHERE "endedAt" IS NULL`);
        await queryRunner.query(`ALTER TABLE "task" ADD "startedAt" TIMESTAMP WITH TIME ZONE`);
        await queryRunner.query(`ALTER TABLE "task" ADD "completedAt" TIMESTAMP WITH TIME ZONE`);
        await queryRunner.query(`ALTER TABLE "taskStatusChange" ADD CONSTRAINT "FK_5d27f6b37b35dab665f1f373628" FOREIGN KEY ("taskId") REFERENCES "task"("taskId") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "taskStatusChange" ADD CONSTRAINT "FK_7034661c63a21b004027c0e5f2b" FOREIGN KEY ("userId") REFERENCES "appUser"("userId") ON DELETE SET NULL ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "workSession" ADD CONSTRAINT "FK_2d3e6e3f24bf299fd49239d12e2" FOREIGN KEY ("taskId") REFERENCES "task"("taskId") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "workSession" ADD CONSTRAINT "FK_38de45bdcda26ef0df6013fc56c" FOREIGN KEY ("userId") REFERENCES "appUser"("userId") ON DELETE CASCADE ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "workSession" DROP CONSTRAINT "FK_38de45bdcda26ef0df6013fc56c"`);
        await queryRunner.query(`ALTER TABLE "workSession" DROP CONSTRAINT "FK_2d3e6e3f24bf299fd49239d12e2"`);
        await queryRunner.query(`ALTER TABLE "taskStatusChange" DROP CONSTRAINT "FK_7034661c63a21b004027c0e5f2b"`);
        await queryRunner.query(`ALTER TABLE "taskStatusChange" DROP CONSTRAINT "FK_5d27f6b37b35dab665f1f373628"`);
        await queryRunner.query(`ALTER TABLE "task" DROP COLUMN "completedAt"`);
        await queryRunner.query(`ALTER TABLE "task" DROP COLUMN "startedAt"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_ee03d3cef7f48f36914998de43"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_38de45bdcda26ef0df6013fc56"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_2d3e6e3f24bf299fd49239d12e"`);
        await queryRunner.query(`DROP TABLE "workSession"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_5d27f6b37b35dab665f1f37362"`);
        await queryRunner.query(`DROP TABLE "taskStatusChange"`);
        await queryRunner.query(`DROP TYPE "public"."taskStatusChange_tostatus_enum"`);
        await queryRunner.query(`DROP TYPE "public"."taskStatusChange_fromstatus_enum"`);
    }

}
