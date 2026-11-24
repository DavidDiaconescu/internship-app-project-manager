import { MigrationInterface, QueryRunner } from "typeorm";

export class AddTaskProjectIdIndex1795425143609 implements MigrationInterface {
    name = 'AddTaskProjectIdIndex1795425143609'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE INDEX "IDX_3797a20ef5553ae87af126bc2f" ON "task" ("projectId") `);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP INDEX "public"."IDX_3797a20ef5553ae87af126bc2f"`);
    }

}