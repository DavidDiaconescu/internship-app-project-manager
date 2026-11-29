import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateUserTable1795957296382 implements MigrationInterface {
    name = 'CreateUserTable1795957296382'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "appUser" ("userId" SERIAL NOT NULL, "userName" character varying(100) NOT NULL, "userEmail" character varying(254) NOT NULL, "passwordHash" character varying NOT NULL, "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), CONSTRAINT "UQ_5e57b90bd74539a0acb484d7da7" UNIQUE ("userEmail"), CONSTRAINT "PK_bb32bc82e9e14e5efe6e119b732" PRIMARY KEY ("userId"))`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE "appUser"`);
    }

}
