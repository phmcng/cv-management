import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  CreateDateColumn,
  UpdateDateColumn,
} from "typeorm";
import { Candidate } from "./Candidate";
import { LevelJob } from "./LevelJob";

@Entity("skills_candidate")
export class SkillsCandidate {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @ManyToOne(() => Candidate, (candidate) => candidate.skills, {
    onDelete: "CASCADE",
  })
  candidate: Candidate;

  @Column()
  name: string;

  @ManyToOne(() => LevelJob, { nullable: true })
  level_job: LevelJob;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;
}
