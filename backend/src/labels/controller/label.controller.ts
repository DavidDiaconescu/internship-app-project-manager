import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  ParseIntPipe,
  Patch,
  Post,
} from '@nestjs/common';
import { CreateLabelDto } from '../dto/create-label.dto.js';
import { UpdateLabelDto } from '../dto/update-label.dto.js';
import { Label } from '../entities/label.entity.js';
import { LabelService } from '../service/label.service.js';
import { CurrentUser } from '../../auth/decorators/current-user.decorator.js';
import type { JwtPayload } from '../../auth/types/auth.types.js';

@Controller()
export class LabelController {
  constructor(private readonly labelService: LabelService) {}

  // example: GET /projects/3/labels
  @Get('projects/:projectId/labels')
  findAll(
    @Param('projectId', ParseIntPipe) projectId: number,
    @CurrentUser() user: JwtPayload,
  ): Promise<Label[]> {
    return this.labelService.findAll(projectId, user.sub);
  }

  // example: GET /labels/7
  @Get('labels/:id')
  findOne(
    @Param('id', ParseIntPipe) id: number,
    @CurrentUser() user: JwtPayload,
  ): Promise<Label> {
    return this.labelService.findOneForUser(id, user.sub);
  }

  // example: POST /projects/3/labels
  @Post('projects/:projectId/labels')
  create(
    @Param('projectId', ParseIntPipe) projectId: number,
    @Body() createLabelDto: CreateLabelDto,
    @CurrentUser() user: JwtPayload,
  ): Promise<Label> {
    return this.labelService.create(projectId, createLabelDto, user.sub);
  }

  // example: PATCH /labels/7
  @Patch('labels/:id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateLabelDto: UpdateLabelDto,
    @CurrentUser() user: JwtPayload,
  ): Promise<Label> {
    return this.labelService.update(id, updateLabelDto, user.sub);
  }

  // example: DELETE /labels/7
  @Delete('labels/:id')
  @HttpCode(204)
  remove(
    @Param('id', ParseIntPipe) id: number,
    @CurrentUser() user: JwtPayload,
  ): Promise<void> {
    return this.labelService.remove(id, user.sub);
  }
}
