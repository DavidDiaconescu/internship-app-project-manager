import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Label } from './entities/label.entity.js';
import { LabelController } from './controller/label.controller.js';
import { LabelService } from './service/label.service.js';
import { LabelRepo } from './repository/label.repository.js';
import { ProjectModule } from '../projects/project.module.js';
import { MemberModule } from '../members/member.module.js';

@Module({
  imports: [TypeOrmModule.forFeature([Label]), ProjectModule, MemberModule],
  controllers: [LabelController],
  providers: [LabelService, LabelRepo],
  exports: [LabelService],
})
export class LabelModule {}
