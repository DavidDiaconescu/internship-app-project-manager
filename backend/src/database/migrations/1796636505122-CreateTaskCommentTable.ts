import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateTaskCommentTable1796636505122 implements MigrationInterface {
    name = 'CreateTaskCommentTable1796636505122'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "taskComment" ("commentId" SERIAL NOT NULL, "commentContent" character varying(2000) NOT NULL, "taskId" integer NOT NULL, "authorId" integer NOT NULL, "resolvedById" integer, "resolvedAt" TIMESTAMP WITH TIME ZONE, "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "editedAt" TIMESTAMP WITH TIME ZONE, CONSTRAINT "PK_34a534c4f88bdde885a40d16b53" PRIMARY KEY ("commentId"))`);
        await queryRunner.query(`CREATE INDEX "IDX_d5d823338f2c6fdeb2e2dc8c57" ON "taskComment"  ("taskId") `);
        await queryRunner.query(`ALTER TABLE "taskComment" ADD CONSTRAINT "FK_d5d823338f2c6fdeb2e2dc8c579" FOREIGN KEY ("taskId") REFERENCES "task"("taskId") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "taskComment" ADD CONSTRAINT "FK_2049c6a2706977e67a6051c1f94" FOREIGN KEY ("authorId") REFERENCES "appUser"("userId") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "taskComment" ADD CONSTRAINT "FK_9048cd77b3fe6a67a5237e155a5" FOREIGN KEY ("resolvedById") REFERENCES "appUser"("userId") ON DELETE SET NULL ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "taskComment" DROP CONSTRAINT "FK_9048cd77b3fe6a67a5237e155a5"`);
        await queryRunner.query(`ALTER TABLE "taskComment" DROP CONSTRAINT "FK_2049c6a2706977e67a6051c1f94"`);
        await queryRunner.query(`ALTER TABLE "taskComment" DROP CONSTRAINT "FK_d5d823338f2c6fdeb2e2dc8c579"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_d5d823338f2c6fdeb2e2dc8c57"`);
        await queryRunner.query(`DROP TABLE "taskComment"`);
    }

}
