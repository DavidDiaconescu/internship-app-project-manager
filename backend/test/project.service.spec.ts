import { vi } from 'vitest'; // mocking helper
import { ProjectService } from '../src/projects/service/project.service.js';
import { ProjectRepo } from '../src/projects/repository/project.repository.js';
import { ProjectStatus } from '../src/projects/entities/project-status.enum.js';

describe('ProjectService', () => {
    it('create returns the saved project', async () => {
        const dto = {
            projectName: 'Website redesign',
            projectStatus: ProjectStatus.ACTIVE,
        }; // input from the request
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