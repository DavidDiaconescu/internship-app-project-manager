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
import { CurrentUser } from '../../auth/decorators/current-user.decorator.js';
import type { JwtPayload } from '../../auth/types/auth.types.js';

@Controller('projects/:projectId/members')
export class MemberController {
  constructor(private readonly memberService: MemberService) {}

  // example: GET /projects/3/members
  @Get()
  findAll(
    @Param('projectId', ParseIntPipe) projectId: number,
    @CurrentUser() user: JwtPayload,
  ): Promise<MemberResponse[]> {
    return this.memberService.findAll(projectId, user.sub);
  }

  // example: GET /projects/3/members/candidates
  @Get('candidates')
  findCandidates(
    @Param('projectId', ParseIntPipe) projectId: number,
    @CurrentUser() user: JwtPayload,
  ): Promise<UserSummary[]> {
    return this.memberService.findCandidates(projectId, user.sub);
  }

  // example: POST /projects/3/members
  @Post()
  add(
    @Param('projectId', ParseIntPipe) projectId: number,
    @CurrentUser() user: JwtPayload,
    @Body() addMemberDto: AddMemberDto,
  ): Promise<MemberResponse> {
    return this.memberService.add(projectId, user.sub, addMemberDto);
  }

  // example: DELETE /projects/3/members/7
  @Delete(':userId')
  @HttpCode(204)
  remove(
    @Param('projectId', ParseIntPipe) projectId: number,
    @Param('userId', ParseIntPipe) userId: number,
    @CurrentUser() user: JwtPayload,
  ): Promise<void> {
    return this.memberService.remove(projectId, user.sub, userId);
  }
}
