import { Entity, PrimaryGeneratedColumn, ManyToOne } from "typeorm";
import { Job } from "./Job";
import { TypeJob } from "./TypeJob";

@Entity("types_jobs")
export class TypesJobs {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @ManyToOne(() => Job, (job) => job.jobTypes, { onDelete: "CASCADE" })
  job: Job;

  @ManyToOne(() => TypeJob, { onDelete: "CASCADE" })
  type_job: TypeJob;
}
