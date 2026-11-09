import { vi } from 'vitest'; // mocking helper
import { Test } from '@nestjs/testing'; // not used yet
import { ProjectService } from '../service/project.service.js'; // class under test
import { ProjectController } from '../controller/project.controller.js'; // not used yet
import { ProjectRepo } from '../repository/project.repository.js'; // just for the type cast

describe('ProjectService', () => {
    it('create returns the saved project', async () => {
        const dto = { projectName: 'Website redesign' }; // input from the request
        const savedProject = { projectId: 1, projectName: 'Website redesign' }; // what the db would return

        // fake repo, no real db needed
        const projectRepo = {
            create: vi.fn().mockResolvedValue(savedProject),
        };

        // inject the fake repo into the service
        const service = new ProjectService(projectRepo as unknown as ProjectRepo);

        const result = await service.create(dto);

        expect(projectRepo.create).toHaveBeenCalledWith(dto); // repo got the dto
        expect(result).toEqual(savedProject); // service returned what repo saved
    });
});