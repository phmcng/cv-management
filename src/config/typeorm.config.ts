import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { Candidate } from '../shared/schemas/Candidate';
import { EducationCandidate } from '../shared/schemas/EducationCandidate';
import { ExperienceCandidate } from '../shared/schemas/ExperienceCandidate';
import { ProjectCandidate } from '../shared/schemas/ProjectCandidate';
import { SkillsCandidate } from '../shared/schemas/SkillsCandidate';
import { AccountCompany } from '../shared/schemas/AccountCompany';
import { Company } from '../shared/schemas/Company';
import { Job } from '../shared/schemas/Job';
import { TypeCompany } from '../shared/schemas/TypeCompany';
import { Location } from '../shared/schemas/Location';
import { TypeJob } from '../shared/schemas/TypeJob';
import { LevelJob } from '../shared/schemas/LevelJob';
import { AddressCompany } from '../shared/schemas/AddressCompany';
import { JobCandidate } from '../shared/schemas/JobCandidate';
import { LevelsJobs } from '../shared/schemas/LevelsJobs';
import { TypesJobs } from '../shared/schemas/TypesJobs';

export const typeOrmConfig: TypeOrmModuleOptions = {
  type: 'mysql',
  host: 'localhost',
  port: 3306,
  username: 'root',
  password: '',
  database: 'cv_management',
  entities: [
    Candidate,
    EducationCandidate,
    ExperienceCandidate,
    ProjectCandidate,
    SkillsCandidate,
    AccountCompany,
    Company,
    Job,
    TypeCompany,
    Location,
    TypeJob,
    LevelJob,
    AddressCompany,
    JobCandidate,
    LevelsJobs,
    TypesJobs,
  ],
  synchronize: true,
};
