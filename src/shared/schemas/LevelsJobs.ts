import { Entity, PrimaryGeneratedColumn, ManyToOne } from "typeorm";
import { Job } from "./Job";
import { LevelJob } from "./LevelJob";

@Entity("levels_jobs")
export class LevelsJobs {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @ManyToOne(() => Job, (job) => job.jobLevels, { onDelete: "CASCADE" })
  job: Job;

  @ManyToOne(() => LevelJob, { onDelete: "CASCADE" })
  level: LevelJob;
}
