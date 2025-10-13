import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Candidate } from '../../shared/schemas/Candidate';
import { CreateCandidateDto } from './dto/create-candidate.dto';

@Injectable()
export class CandidateService {
  constructor(
    @InjectRepository(Candidate)
    private candidateRepo: Repository<Candidate>,
  ) {}

  async findAll(): Promise<Candidate[]> {
    return this.candidateRepo.find();
  }

  async create(createDto: CreateCandidateDto): Promise<Candidate> {
    const newCandidate = this.candidateRepo.create(createDto);
    return this.candidateRepo.save(newCandidate);
  }
}
