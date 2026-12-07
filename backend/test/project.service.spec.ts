import { NotFoundException } from '@nestjs/common';
import { vi } from 'vitest';
import { ProjectService } from '../src/projects/service/project.service.js';
import { ProjectRepo } from '../src/projects/repository/project.repository.js';
import { ProjectAccessService } from '../src/members/service/project-access.service.js';

describe('ProjectService', () => {
  it('remove throws NotFoundException when the project does not exist', async () => {
    // fakes with only the methods remove() calls; no real db needed
    const projectRepo = { remove: vi.fn().mockResolvedValue(false) };
    const projectAccess = { assertOwner: vi.fn().mockResolvedValue(undefined) };

    // the casts are needed because the mocks don't have everything the real classes have
    const service = new ProjectService(
      projectRepo as unknown as ProjectRepo,
      projectAccess as unknown as ProjectAccessService,
    );

    await expect(service.remove(99, 1)).rejects.toThrow(NotFoundException);
    expect(projectRepo.remove).toHaveBeenCalledWith(99);
  });
});
