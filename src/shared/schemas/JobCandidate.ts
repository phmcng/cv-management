import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
} from "typeorm";
import { Job } from "./Job";
import { Candidate } from "./Candidate";

@Entity("jobs_candidates")
export class JobCandidate {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @ManyToOne(() => Job, (job) => job.jobCandidates, { onDelete: "CASCADE" })
  job: Job;

  @ManyToOne(() => Candidate, (candidate) => candidate.jobCandidates, {
    onDelete: "CASCADE",
  })
  candidate: Candidate;

  @Column({ nullable: true })
  cv_url: string;

  @Column({ type: "text", nullable: true })
  content: string;

  @Column({ type: "tinyint", default: 0 })
  status: number;
}
