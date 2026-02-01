import api from './api';

class ApplicationService {
  /**
   * Submit a job application
   */
  async submitApplication(data: {
    jobId: number;
    resumeId?: number;
    coverLetter?: string;
    notes?: string;
  }) {
    const response = await api.post('/applications', data);
    return response.data.data;
  }

  /**
   * Get user's applications
   */
  async getUserApplications() {
    const response = await api.get('/applications');
    return response.data.data || [];
  }

  /**
   * Get application by ID
   */
  async getApplication(id: number) {
    const response = await api.get(`/applications/${id}`);
    return response.data.data;
  }

  /**
   * Update application status
   */
  async updateStatus(id: number, status: string) {
    const response = await api.patch(`/applications/${id}/status`, { status });
    return response.data.data;
  }

  /**
   * Delete application
   */
  async deleteApplication(id: number) {
    const response = await api.delete(`/applications/${id}`);
    return response.data.data;
  }
}

export default new ApplicationService();
