import { ProjectStatus } from "./project-status.enum";
import { Entity, PrimaryGeneratedColumn, Column } from "typeorm";

@Entity()
export class Project {
    

    @PrimaryGeneratedColumn()
    projectId: number;

    @Column()
    projectName: string;

    @Column()
    projectDescription: string;

    @Column()
    projectStatus: ProjectStatus;


    // constructor
    constructor(projectName: string, projectDescription: string, projectStatus: ProjectStatus) {
        this.projectName = projectName;
        this.projectDescription = projectDescription;
        this.projectStatus = projectStatus;
    }
}

