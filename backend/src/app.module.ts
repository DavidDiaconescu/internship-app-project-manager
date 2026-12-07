import { Module } from '@nestjs/common';
import { DatabaseModule } from './database/database.module.js';
import { ProjectModule } from './projects/project.module.js';
import { TaskModule } from './tasks/task.module.js';
import { LabelModule } from './labels/label.module.js';
import { AuthModule } from './auth/auth.module.js';
import { MemberModule } from './members/member.module.js';
import { CommentModule } from './comments/comment.module.js';
import { WorkSessionModule } from './work-sessions/work-session.module.js';
import { AnalyticsModule } from './analytics/analytics.module.js';

@Module({
  imports: [
    // TypeOrmModule.forRoot with the options from data-source.ts
    DatabaseModule,
    // ProjectController, ProjectService and ProjectRepo
    ProjectModule,
    // TaskController, TaskService and TaskRepo
    TaskModule,
    // LabelController, LabelService and LabelRepo
    LabelModule,
    // AuthController, AuthService and the global JwtAuthGuard
    AuthModule,
    // MemberController, MemberService, MemberRepo and ProjectAccessService
    MemberModule,
    // CommentController, CommentService and CommentRepo
    CommentModule,
    // WorkSessionController, WorkSessionService and WorkSessionRepo
    WorkSessionModule,
    // AnalyticsController, AnalyticsService and AnalyticsRepo
    AnalyticsModule,
  ],
})
export class AppModule {}
