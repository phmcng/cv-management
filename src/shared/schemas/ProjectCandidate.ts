import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  CreateDateColumn,
  UpdateDateColumn,
} from "typeorm";
import { Candidate } from "./Candidate";

@Entity("project_candidate")
export class ProjectCandidate {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @ManyToOne(() => Candidate, (candidate) => candidate.projects, {
    onDelete: "CASCADE",
  })
  candidate: Candidate;

  @Column()
  name: string;

  @Column({ nullable: true })
  link: string;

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
