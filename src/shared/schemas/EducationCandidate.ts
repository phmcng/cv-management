import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  CreateDateColumn,
  UpdateDateColumn,
} from "typeorm";
import { Candidate } from "./Candidate";

@Entity("education_candidate")
export class EducationCandidate {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @ManyToOne(() => Candidate, (candidate) => candidate.educations, {
    onDelete: "CASCADE",
  })
  candidate: Candidate;

  @Column()
  name_education: string;

  @Column()
  major: string;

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
