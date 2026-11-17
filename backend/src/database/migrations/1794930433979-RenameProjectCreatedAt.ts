import { MigrationInterface, QueryRunner } from 'typeorm';

export class RenameProjectCreatedAt1794930433979 implements MigrationInterface {
    name = 'RenameProjectCreatedAt1794930433979';

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(
            `ALTER TABLE "project" RENAME COLUMN "created_at" TO "createdAt"`,
        );
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(
            `ALTER TABLE "project" RENAME COLUMN "createdAt" TO "created_at"`,
        );
    }
}