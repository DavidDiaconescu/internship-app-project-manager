import { NotFoundException } from '@nestjs/common';
import { vi } from 'vitest';
import { ProjectService } from '../src/projects/service/project.service.js';
import { ProjectRepo } from '../src/projects/repository/project.repository.js';
import { ProjectAccessService } from '../src/members/service/project-access.service.js';

describe('ProjectService', () => {
  it('findOneWithoutAccessCheck throws NotFoundException when the project does not exist', async () => {
    // fake repo with only the method the service calls; no real db needed
    const projectRepo = { findOne: vi.fn().mockResolvedValue(null) };

    // the cast is needed because the mock doesn't have everything ProjectRepo has
    // (the other methods and the private TypeORM repository)
    const service = new ProjectService(
      projectRepo as unknown as ProjectRepo,
      {} as ProjectAccessService,
    );

    await expect(service.findOneWithoutAccessCheck(99)).rejects.toThrow(
      NotFoundException,
    );
    expect(projectRepo.findOne).toHaveBeenCalledWith(99);
  });
});
