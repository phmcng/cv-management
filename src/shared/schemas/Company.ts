import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToOne,
  OneToMany,
  ManyToOne,
  CreateDateColumn,
  UpdateDateColumn,
  JoinColumn,
} from "typeorm";
import { AccountCompany } from "./AccountCompany";
import { TypeCompany } from "./TypeCompany";
import { Job } from "./Job";
import { AddressCompany } from "./AddressCompany";

@Entity("companies")
export class Company {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @OneToOne(() => AccountCompany, (acc) => acc.company, {
    onDelete: "CASCADE",
  })
  @JoinColumn({ name: "account_company_id" })
  account: AccountCompany;

  @Column()
  name: string;

  @Column({ nullable: true })
  logo: string;

  @Column({ nullable: true })
  website: string;

  @Column({ nullable: true })
  link_fb: string;

  @Column({ nullable: true })
  link_linkeidn: string;

  @Column({ type: "int", default: 0 })
  follower: number;

  @Column({ type: "int", default: 0 })
  size: number;

  @ManyToOne(() => TypeCompany, (type) => type.companies)
  typeCompany: TypeCompany;

  @Column({ type: "text", nullable: true })
  description: string;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;

  @OneToMany(() => Job, (job) => job.company)
  jobs: Job[];

  @OneToMany(() => AddressCompany, (addr) => addr.company)
  addresses: AddressCompany[];
}
