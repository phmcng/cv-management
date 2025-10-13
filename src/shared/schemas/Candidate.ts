import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToMany,
  CreateDateColumn,
  UpdateDateColumn,
} from "typeorm";
import { EducationCandidate } from "./EducationCandidate";
import { ExperienceCandidate } from "./ExperienceCandidate";
import { ProjectCandidate } from "./ProjectCandidate";
import { SkillsCandidate } from "./SkillsCandidate";
import { JobCandidate } from "./JobCandidate";

@Entity("candidates")
export class Candidate {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column()
  name: string;

  @Column({ type: "tinyint", default: 1 })
  isOpen: number;

  @Column({ type: "date", nullable: true })
  dob: Date;

  @Column({ nullable: true })
  address: string;

  @Column({ unique: true })
  email: string;

  @Column({ length: 20 })
  phone: string;

  @Column()
  password: string;

  @Column({ type: "tinyint", nullable: true })
  gender: number;

  @Column({ nullable: true })
  link_fb: string;

  @Column({ nullable: true })
  link_linkeidn: string;

  @Column({ nullable: true })
  link_git: string;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;

  @OneToMany(() => EducationCandidate, (edu) => edu.candidate)
  educations: EducationCandidate[];

  @OneToMany(() => ExperienceCandidate, (exp) => exp.candidate)
  experiences: ExperienceCandidate[];

  @OneToMany(() => ProjectCandidate, (proj) => proj.candidate)
  projects: ProjectCandidate[];

  @OneToMany(() => SkillsCandidate, (skill) => skill.candidate)
  skills: SkillsCandidate[];

  @OneToMany(() => JobCandidate, (jc) => jc.candidate)
  jobCandidates: JobCandidate[];
}
