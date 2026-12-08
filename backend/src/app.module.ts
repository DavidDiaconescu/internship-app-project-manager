import { Module } from '@nestjs/common';
import { APP_GUARD } from '@nestjs/core';
import { ThrottlerGuard, ThrottlerModule } from '@nestjs/throttler';
import { DatabaseModule } from './database/database.module.js';
import { ProjectModule } from './projects/project.module.js';
import { TaskModule } from './tasks/task.module.js';
import { LabelModule } from './labels/label.module.js';
import { AuthModule } from './auth/auth.module.js';
import { MemberModule } from './members/member.module.js';
import { CommentModule } from './comments/comment.module.js';
import { WorkSessionModule } from './work-sessions/work-session.module.js';
import { AnalyticsModule } from './analytics/analytics.module.js';
import {
  GLOBAL_RATE_LIMIT,
  RATE_LIMIT_MESSAGE,
  RATE_LIMIT_TTL_MS,
} from './common/constants/rate-limit.constants.js';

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
    // Rate limiting per IP for every route, stricter on login and register
    ThrottlerModule.forRoot({
      throttlers: [{ ttl: RATE_LIMIT_TTL_MS, limit: GLOBAL_RATE_LIMIT }],
      errorMessage: RATE_LIMIT_MESSAGE,
    }),
  ],
  providers: [{ provide: APP_GUARD, useClass: ThrottlerGuard }],
})
export class AppModule {}
