import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  OneToMany,
  CreateDateColumn,
  UpdateDateColumn,
} from "typeorm";
import { Company } from "./Company";
import { Location } from "./Location";
import { JobCandidate } from "./JobCandidate";
import { LevelsJobs } from "./LevelsJobs";
import { TypesJobs } from "./TypesJobs";

@Entity("jobs")
export class Job {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column()
  title: string;

  @ManyToOne(() => Company, (company) => company.jobs, { onDelete: "CASCADE" })
  company: Company;

  @Column({ type: "text" })
  description: string;

  @Column({ nullable: true })
  salary: string;

  @ManyToOne(() => Location, { nullable: true })
  location: Location;

  @Column({ type: "date", nullable: true })
  expire_at: Date;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;

  @OneToMany(() => JobCandidate, (jc) => jc.job)
  jobCandidates: JobCandidate[];

  @OneToMany(() => LevelsJobs, (lj) => lj.job)
  jobLevels: LevelsJobs[];

  @OneToMany(() => TypesJobs, (tj) => tj.job)
  jobTypes: TypesJobs[];
}
