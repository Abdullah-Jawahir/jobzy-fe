import api from './api';

class UserService {
  /**
   * Get user profile
   */
  async getProfile() {
    const response = await api.get('/users/profile');
    return response.data.data;
  }

  /**
   * Update user profile
   */
  async updateProfile(data: {
    firstName?: string;
    lastName?: string;
    email?: string;
  }) {
    const response = await api.put('/users/profile', data);
    return response.data.data;
  }

  /**
   * Get user preferences
   */
  async getPreferences() {
    const response = await api.get('/users/preferences');
    return response.data.data;
  }

  /**
   * Update user preferences
   */
  async updatePreferences(data: {
    preferredLocations?: string[];
    preferredJobTypes?: string[];
    minSalary?: number;
    maxSalary?: number;
    remoteOnly?: boolean;
    experienceLevel?: string;
  }) {
    const response = await api.put('/users/preferences', data);
    return response.data.data;
  }

  /**
   * Update user skills
   */
  async updateSkills(skills: Array<{
    skillName: string;
    proficiencyLevel: string;
  }>) {
    const response = await api.put('/users/skills', { skills });
    return response.data.data;
  }
}

export default new UserService();
