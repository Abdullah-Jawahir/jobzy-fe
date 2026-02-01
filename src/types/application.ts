import type { Job } from './job';

export interface Application {
  id: number;
  userId: number;
  jobId: number;
  job?: Job; // Optional job details from backend
  status: 'PENDING' | 'SUBMITTED' | 'REVIEWING' | 'REJECTED' | 'ACCEPTED' | 'WITHDRAWN';
  appliedAt: string;
  notes?: string;
  coverLetter?: string;
  resumeId?: number;
}

export interface ApplicationRequest {
  jobId: number;
  resumeId?: number;
  coverLetter?: string;
  notes?: string;
}
