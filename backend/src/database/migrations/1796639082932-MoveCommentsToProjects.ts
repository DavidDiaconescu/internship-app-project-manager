import { MigrationInterface, QueryRunner } from "typeorm";

export class MoveCommentsToProjects1796639082932 implements MigrationInterface {
    name = 'MoveCommentsToProjects1796639082932'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "projectComment" ("commentId" SERIAL NOT NULL, "commentContent" character varying(2000) NOT NULL, "projectId" integer NOT NULL, "authorId" integer NOT NULL, "resolvedById" integer, "resolvedAt" TIMESTAMP WITH TIME ZONE, "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "editedAt" TIMESTAMP WITH TIME ZONE, CONSTRAINT "PK_35fe048276c955da64536db9782" PRIMARY KEY ("commentId"))`);
        await queryRunner.query(`CREATE INDEX "IDX_db251ba5c913de403e03ba3f65" ON "projectComment"  ("projectId") `);
        await queryRunner.query(`ALTER TABLE "projectComment" ADD CONSTRAINT "FK_db251ba5c913de403e03ba3f654" FOREIGN KEY ("projectId") REFERENCES "project"("projectId") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "projectComment" ADD CONSTRAINT "FK_9b209e4747cce8dec3bb2b529c4" FOREIGN KEY ("authorId") REFERENCES "appUser"("userId") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "projectComment" ADD CONSTRAINT "FK_60e7e199761e043a199d65a07a7" FOREIGN KEY ("resolvedById") REFERENCES "appUser"("userId") ON DELETE SET NULL ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "projectComment" DROP CONSTRAINT "FK_60e7e199761e043a199d65a07a7"`);
        await queryRunner.query(`ALTER TABLE "projectComment" DROP CONSTRAINT "FK_9b209e4747cce8dec3bb2b529c4"`);
        await queryRunner.query(`ALTER TABLE "projectComment" DROP CONSTRAINT "FK_db251ba5c913de403e03ba3f654"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_db251ba5c913de403e03ba3f65"`);
        await queryRunner.query(`DROP TABLE "projectComment"`);
    }

}
