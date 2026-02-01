import api from './api';
import type { Job, JobFilters, JobResponse } from '../types/job';

class JobService {
  /**
   * Get all jobs with filters and pagination
   */
  async getAllJobs(params?: {
    page?: number;
    size?: number;
    location?: string;
    type?: string;
    experienceLevel?: string;
    remote?: boolean;
  }) {
    const response = await api.get<JobResponse>('/jobs', { params });
    return response.data.data;
  }

  /**
   * Get single job by ID
   */
  async getJobById(id: number) {
    const response = await api.get(`/jobs/${id}`);
    return response.data.data;
  }

  /**
   * Search jobs by keyword
   */
  async searchJobs(keyword: string, page = 0, size = 20) {
    const response = await api.get<JobResponse>('/jobs/search', {
      params: { keyword, page, size }
    });
    return response.data.data;
  }

  /**
   * Get matched jobs based on user profile
   */
  async getMatchedJobs() {
    const response = await api.get('/jobs/matches');
    return response.data.data || [];
  }
}

export default new JobService();
