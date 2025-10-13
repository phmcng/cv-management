import { Entity, PrimaryGeneratedColumn, Column, OneToOne } from "typeorm";
import { Company } from "./Company.js";

@Entity("account_company")
export class AccountCompany {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column({ unique: true })
  email: string;

  @Column()
  password: string;

  @OneToOne(() => Company, (company) => company.account)
  company: Company;
}
