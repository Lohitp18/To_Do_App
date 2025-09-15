import { apiClient } from './api';
import { User, AuthResponse } from '../types';

export class AuthService {
  private static SESSION_KEY = 'user_session';

  static async register(name: string, email: string, password: string): Promise<User | null> {
    try {
      const response: AuthResponse = await apiClient.register(name, email, password);
      this.setSession(response.user);
      return response.user;
    } catch (error) {
      console.error('Registration error:', error);
      return null;
    }
  }

  static async login(email: string, password: string): Promise<User | null> {
    try {
      const response: AuthResponse = await apiClient.login(email, password);
      this.setSession(response.user);
      return response.user;
    } catch (error) {
      console.error('Login error:', error);
      return null;
    }
  }

  static logout(): void {
    localStorage.removeItem(this.SESSION_KEY);
    apiClient.clearToken();
  }

  static getSession(): User | null {
    try {
      const sessionData = localStorage.getItem(this.SESSION_KEY);
      return sessionData ? JSON.parse(sessionData) : null;
    } catch {
      return null;
    }
  }

  static setSession(user: User): void {
    localStorage.setItem(this.SESSION_KEY, JSON.stringify(user));
  }
}