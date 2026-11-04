import { ProjectStatus } from "./project-status.enum.js"; //for imports we need to add the .js extension because of the way TypeScript compiles the code to JavaScript. In JavaScript, the file extension is required for module imports.
import { Entity, PrimaryGeneratedColumn, Column } from "typeorm";

@Entity() //TypeORM adnotations, for automatic sql code generations and mapping to the database (same principle as JPA in Java))
export class Project {
    

    @PrimaryGeneratedColumn()
    projectId: number;

    @Column()
    projectName: string;

    @Column({ nullable: true }) //nullable: true means that this field can be null in the database
    projectDescription?: string;  //? means that this field is optional 


    @Column({type: "enum", enum: ProjectStatus, default: ProjectStatus.ACTIVE}) //default value is ACTIVE. we completed the annotation to tell typeorm that this field is an enum and what enum it is. we also set a default value for the enum.
    projectStatus: ProjectStatus;

    projectFinalName: string;
    // constructor
    constructor(projectName: string, projectDescription: string, projectStatus: ProjectStatus) {
        this.projectName = projectName;
        this.projectDescription = projectDescription;
        this.projectStatus = projectStatus;
    }
}

