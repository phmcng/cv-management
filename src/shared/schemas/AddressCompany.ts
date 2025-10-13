import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
} from "typeorm";
import { Company } from "./Company";
import { Location } from "./Location";

@Entity("address_companies")
export class AddressCompany {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @ManyToOne(() => Company, (company) => company.addresses, {
    onDelete: "CASCADE",
  })
  company: Company;

  @Column()
  address: string;

  @Column({ nullable: true })
  map_url: string;

  @ManyToOne(() => Location, { nullable: true })
  location: Location;
}
