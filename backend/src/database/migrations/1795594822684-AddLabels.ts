import { MigrationInterface, QueryRunner } from "typeorm";

export class AddLabels1795594822684 implements MigrationInterface {
    name = 'AddLabels1795594822684'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "label" ("labelId" SERIAL NOT NULL, "labelName" character varying(50) NOT NULL, "labelColor" character varying(7) NOT NULL DEFAULT '#3B82F6', "projectId" integer NOT NULL, CONSTRAINT "UQ_62d38e5c5eb79f657f445b887f3" UNIQUE ("projectId", "labelName"), CONSTRAINT "PK_bab2db97da08b3dae128d82b297" PRIMARY KEY ("labelId"))`);
        await queryRunner.query(`CREATE TABLE "taskLabel" ("labelId" integer NOT NULL, "taskId" integer NOT NULL, CONSTRAINT "PK_0c59ca1a559aaeed1618f8e940c" PRIMARY KEY ("labelId", "taskId"))`);
        await queryRunner.query(`CREATE INDEX "IDX_debae804be6433c7fca8900e90" ON "taskLabel"  ("labelId") `);
        await queryRunner.query(`CREATE INDEX "IDX_64fc59950c15200d0185ff4b31" ON "taskLabel"  ("taskId") `);
        await queryRunner.query(`ALTER TABLE "label" ADD CONSTRAINT "FK_2359bfea7db1c9aa2a0c426cf67" FOREIGN KEY ("projectId") REFERENCES "project"("projectId") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "taskLabel" ADD CONSTRAINT "FK_debae804be6433c7fca8900e900" FOREIGN KEY ("labelId") REFERENCES "label"("labelId") ON DELETE CASCADE ON UPDATE CASCADE`);
        await queryRunner.query(`ALTER TABLE "taskLabel" ADD CONSTRAINT "FK_64fc59950c15200d0185ff4b317" FOREIGN KEY ("taskId") REFERENCES "task"("taskId") ON DELETE CASCADE ON UPDATE CASCADE`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "taskLabel" DROP CONSTRAINT "FK_64fc59950c15200d0185ff4b317"`);
        await queryRunner.query(`ALTER TABLE "taskLabel" DROP CONSTRAINT "FK_debae804be6433c7fca8900e900"`);
        await queryRunner.query(`ALTER TABLE "label" DROP CONSTRAINT "FK_2359bfea7db1c9aa2a0c426cf67"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_64fc59950c15200d0185ff4b31"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_debae804be6433c7fca8900e90"`);
        await queryRunner.query(`DROP TABLE "taskLabel"`);
        await queryRunner.query(`DROP TABLE "label"`);
    }

}
