import {
  MigrationInterface,
  QueryRunner,
  Table,
  TableForeignKey,
  TableIndex,
} from 'typeorm';

type TaskCommentRow = {
  commentContent: string;
  projectId: number;
  authorId: number;
  resolvedById: number | null;
  resolvedAt: Date | null;
  createdAt: Date;
  editedAt: Date | null;
};

export class DropTaskCommentTable1796639116845 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    if (!(await queryRunner.hasTable('taskComment'))) {
      return;
    }

    const oldComments = await queryRunner.manager
      .createQueryBuilder()
      .select('*')
      .from('taskComment', 'comment')
      .orderBy('"commentId"', 'ASC')
      .getRawMany<TaskCommentRow & { taskId: number }>();
    const tasks = await queryRunner.manager
      .createQueryBuilder()
      .select(['task.taskId AS "taskId"', 'task.projectId AS "projectId"'])
      .from('task', 'task')
      .getRawMany<{ taskId: number; projectId: number }>();
    const projectIdByTask = new Map(
      tasks.map((task) => [task.taskId, task.projectId]),
    );

    const rows: TaskCommentRow[] = oldComments
      .filter((comment) => projectIdByTask.has(comment.taskId))
      .map((comment) => ({
        commentContent: comment.commentContent,
        projectId: projectIdByTask.get(comment.taskId) as number,
        authorId: comment.authorId,
        resolvedById: comment.resolvedById,
        resolvedAt: comment.resolvedAt,
        createdAt: comment.createdAt,
        editedAt: comment.editedAt,
      }));

    if (rows.length > 0) {
      await queryRunner.manager
        .createQueryBuilder()
        .insert()
        .into('projectComment', [
          'commentContent',
          'projectId',
          'authorId',
          'resolvedById',
          'resolvedAt',
          'createdAt',
          'editedAt',
        ])
        .values(rows)
        .execute();
    }

    await queryRunner.dropTable('taskComment', true, true, true);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.createTable(
      new Table({
        name: 'taskComment',
        columns: [
          { name: 'commentId', type: 'int', isPrimary: true, isGenerated: true, generationStrategy: 'increment' },
          { name: 'commentContent', type: 'varchar', length: '2000' },
          { name: 'taskId', type: 'int' },
          { name: 'authorId', type: 'int' },
          { name: 'resolvedById', type: 'int', isNullable: true },
          { name: 'resolvedAt', type: 'timestamptz', isNullable: true },
          { name: 'createdAt', type: 'timestamptz', default: 'now()' },
          { name: 'editedAt', type: 'timestamptz', isNullable: true },
        ],
      }),
      true,
    );
    await queryRunner.createIndex('taskComment', new TableIndex({ columnNames: ['taskId'] }));
    await queryRunner.createForeignKeys('taskComment', [
      new TableForeignKey({ columnNames: ['taskId'], referencedTableName: 'task', referencedColumnNames: ['taskId'], onDelete: 'CASCADE' }),
      new TableForeignKey({ columnNames: ['authorId'], referencedTableName: 'appUser', referencedColumnNames: ['userId'], onDelete: 'CASCADE' }),
      new TableForeignKey({ columnNames: ['resolvedById'], referencedTableName: 'appUser', referencedColumnNames: ['userId'], onDelete: 'SET NULL' }),
    ]);
  }
}
