import api from './api';
import type {
  LoginRequest,
  RegisterRequest,
  AuthResponse
} from '../types/auth';

class AuthService {
  private readonly TOKEN_KEY = 'jobzy_token';
  private readonly USER_KEY = 'jobzy_user';

  /**
   * Register a new user
   */
  async register(data: RegisterRequest): Promise<AuthResponse> {
    const response = await api.post<AuthResponse>('/auth/register', data);

    if (response.data.success && response.data.data) {
      this.setAuth(response.data.data);
    }

    return response.data;
  }

  /**
   * Login user
   */
  async login(data: LoginRequest): Promise<AuthResponse> {
    const response = await api.post<AuthResponse>('/auth/login', data);

    if (response.data.success && response.data.data) {
      this.setAuth(response.data.data);
    }

    return response.data;
  }

  /**
   * Get current authenticated user
   */
  async getCurrentUser() {
    const response = await api.get('/auth/me');
    return response.data;
  }

  /**
   * Logout user
   */
  logout() {
    localStorage.removeItem(this.TOKEN_KEY);
    localStorage.removeItem(this.USER_KEY);
    window.location.href = '/login';
  }

  /**
   * Store authentication data
   */
  private setAuth(authData: any) {
    if (authData.token) {
      localStorage.setItem(this.TOKEN_KEY, authData.token);
    }

    const userData = {
      id: authData.id,
      email: authData.email,
      firstName: authData.firstName,
      lastName: authData.lastName,
      role: authData.role
    };

    localStorage.setItem(this.USER_KEY, JSON.stringify(userData));
  }

  /**
   * Get stored token
   */
  getToken(): string | null {
    return localStorage.getItem(this.TOKEN_KEY);
  }

  /**
   * Get stored user
   */
  getUser() {
    const userStr = localStorage.getItem(this.USER_KEY);
    return userStr ? JSON.parse(userStr) : null;
  }

  /**
   * Check if user is authenticated
   */
  isAuthenticated(): boolean {
    return !!this.getToken();
  }
}

export default new AuthService();
