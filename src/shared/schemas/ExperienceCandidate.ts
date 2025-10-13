import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  CreateDateColumn,
  UpdateDateColumn,
} from "typeorm";
import { Candidate } from "./Candidate";

@Entity("experience_candidate")
export class ExperienceCandidate {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @ManyToOne(() => Candidate, (candidate) => candidate.experiences, {
    onDelete: "CASCADE",
  })
  candidate: Candidate;

  @Column()
  position: string;

  @Column()
  company: string;

  @Column({ type: "date" })
  started_at: Date;

  @Column({ type: "date", nullable: true })
  end_at: Date;

  @Column({ nullable: true })
  info: string;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;
}
