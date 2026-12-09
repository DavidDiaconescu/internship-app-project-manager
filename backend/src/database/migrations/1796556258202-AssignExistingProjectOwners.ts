import { MigrationInterface, QueryRunner } from 'typeorm';

const OWNER_ROLE = 'owner';

export class AssignExistingProjectOwners1796556258202 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    const projectIds = await this.findProjectIds(queryRunner);
    const ownedProjectIds = await this.findOwnedProjectIds(queryRunner);
    const projectIdsWithoutOwner = projectIds.filter(
      (projectId) => !ownedProjectIds.includes(projectId),
    );
    if (projectIdsWithoutOwner.length === 0) {
      return;
    }

    const firstUserId = await this.findFirstUserId(queryRunner);
    if (firstUserId === undefined) {
      throw new Error(
        'Register a user before running this migration: existing projects need an owner',
      );
    }

    await queryRunner.manager
      .createQueryBuilder()
      .insert()
      .into('projectMember', ['projectId', 'userId', 'memberRole'])
      .values(
        projectIdsWithoutOwner.map((projectId) => ({
          projectId,
          userId: firstUserId,
          memberRole: OWNER_ROLE,
        })),
      )
      .execute();
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    const firstUserId = await this.findFirstUserId(queryRunner);
    if (firstUserId === undefined) {
      return;
    }

    await queryRunner.manager
      .createQueryBuilder()
      .delete()
      .from('projectMember')
      .where({ userId: firstUserId, memberRole: OWNER_ROLE })
      .execute();
  }

  private async findFirstUserId(
    queryRunner: QueryRunner,
  ): Promise<number | undefined> {
    const firstUser = await queryRunner.manager
      .createQueryBuilder()
      .select('appUser.userId', 'userId')
      .from('appUser', 'appUser')
      .orderBy('appUser.userId', 'ASC')
      .limit(1)
      .getRawOne<{ userId: number }>();
    return firstUser?.userId;
  }

  private async findProjectIds(queryRunner: QueryRunner): Promise<number[]> {
    const projects = await queryRunner.manager
      .createQueryBuilder()
      .select('project.projectId', 'projectId')
      .from('project', 'project')
      .getRawMany<{ projectId: number }>();
    return projects.map((project) => project.projectId);
  }

  private async findOwnedProjectIds(
    queryRunner: QueryRunner,
  ): Promise<number[]> {
    const owners = await queryRunner.manager
      .createQueryBuilder()
      .select('projectMember.projectId', 'projectId')
      .from('projectMember', 'projectMember')
      .where({ memberRole: OWNER_ROLE })
      .getRawMany<{ projectId: number }>();
    return owners.map((owner) => owner.projectId);
  }
}
