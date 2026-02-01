export interface Job {
  id: number;
  title: string;
  company: string;
  location: string;
  jobType: string;
  salary?: string;
  description: string;
  requirements: string;
  experienceLevel: string;
  postedAt: string;
  isActive: boolean;
  skills: string[];
  fitScore?: number;
  companyLogoUrl?: string;
  applyUrl?: string;
}

export interface JobFilters {
  location?: string;
  type?: string;
  experienceLevel?: string;
  remote?: boolean;
  page?: number;
  size?: number;
}

export interface JobResponse {
  success: boolean;
  message: string;
  data: {
    content: Job[];
    totalElements: number;
    totalPages: number;
    number: number;
    size: number;
  };
  timestamp: string;
}
