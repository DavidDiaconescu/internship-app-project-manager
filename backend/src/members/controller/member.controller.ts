import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  ParseIntPipe,
  Post,
} from '@nestjs/common';
import { MemberService } from '../service/member.service.js';
import { AddMemberDto } from '../dto/add-member.dto.js';
import type { MemberResponse, UserSummary } from '../types/member.types.js';
import { CurrentUserId } from '../../auth/decorators/current-user-id.decorator.js';

@Controller('projects/:projectId/members')
export class MemberController {
  constructor(private readonly memberService: MemberService) {}

  // example: GET /projects/3/members
  @Get()
  findAll(
    @Param('projectId', ParseIntPipe) projectId: number,
    @CurrentUserId() currentUserId: number,
  ): Promise<MemberResponse[]> {
    return this.memberService.findAll(projectId, currentUserId);
  }

  // example: GET /projects/3/members/candidates
  @Get('candidates')
  findCandidates(
    @Param('projectId', ParseIntPipe) projectId: number,
    @CurrentUserId() currentUserId: number,
  ): Promise<UserSummary[]> {
    return this.memberService.findCandidates(projectId, currentUserId);
  }

  // example: POST /projects/3/members
  @Post()
  add(
    @Param('projectId', ParseIntPipe) projectId: number,
    @CurrentUserId() currentUserId: number,
    @Body() addMemberDto: AddMemberDto,
  ): Promise<MemberResponse> {
    return this.memberService.add(projectId, currentUserId, addMemberDto);
  }

  // example: DELETE /projects/3/members/7
  @Delete(':userId')
  @HttpCode(204)
  remove(
    @Param('projectId', ParseIntPipe) projectId: number,
    @Param('userId', ParseIntPipe) userId: number,
    @CurrentUserId() currentUserId: number,
  ): Promise<void> {
    return this.memberService.remove(projectId, currentUserId, userId);
  }
}
