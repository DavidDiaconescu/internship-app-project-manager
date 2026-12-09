import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateProjectMemberTable1796556093266 implements MigrationInterface {
    name = 'CreateProjectMemberTable1796556093266'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TYPE "public"."projectMember_memberrole_enum" AS ENUM('owner', 'member')`);
        await queryRunner.query(`CREATE TABLE "projectMember" ("projectMemberId" SERIAL NOT NULL, "projectId" integer NOT NULL, "userId" integer NOT NULL, "memberRole" "public"."projectMember_memberrole_enum" NOT NULL DEFAULT 'member', "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), CONSTRAINT "UQ_506ead4b0d5156f57e2d7583c48" UNIQUE ("projectId", "userId"), CONSTRAINT "PK_e4802cfc9605f433112a611f5ce" PRIMARY KEY ("projectMemberId"))`);
        await queryRunner.query(`CREATE INDEX "IDX_459489c1c1840899deb54a2dd6" ON "projectMember"  ("userId") `);
        await queryRunner.query(`CREATE UNIQUE INDEX "IDX_bc73fdb94aa23ccf5458860bd1" ON "projectMember"  ("projectId") WHERE "memberRole" = 'owner'`);
        await queryRunner.query(`ALTER TABLE "projectMember" ADD CONSTRAINT "FK_d906fa41ffad9654b0f13168ff8" FOREIGN KEY ("projectId") REFERENCES "project"("projectId") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "projectMember" ADD CONSTRAINT "FK_459489c1c1840899deb54a2dd6c" FOREIGN KEY ("userId") REFERENCES "appUser"("userId") ON DELETE CASCADE ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "projectMember" DROP CONSTRAINT "FK_459489c1c1840899deb54a2dd6c"`);
        await queryRunner.query(`ALTER TABLE "projectMember" DROP CONSTRAINT "FK_d906fa41ffad9654b0f13168ff8"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_bc73fdb94aa23ccf5458860bd1"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_459489c1c1840899deb54a2dd6"`);
        await queryRunner.query(`DROP TABLE "projectMember"`);
        await queryRunner.query(`DROP TYPE "public"."projectMember_memberrole_enum"`);
    }

}
