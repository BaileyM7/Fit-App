import type { User } from '@gerk/shared';

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

export const authService = {
  async signup(
    _email: string,
    _password: string,
    _displayName: string,
  ): Promise<{ user: User; tokens: AuthTokens }> {
    // TODO: POST /api/v1/auth/signup
    throw new Error('Not implemented');
  },

  async login(
    _email: string,
    _password: string,
  ): Promise<{ user: User; tokens: AuthTokens }> {
    // TODO: POST /api/v1/auth/login
    throw new Error('Not implemented');
  },

  async logout(): Promise<void> {
    // TODO: POST /api/v1/auth/logout
    // TODO: Clear stored tokens
    throw new Error('Not implemented');
  },

  async getMe(): Promise<User> {
    // TODO: GET /api/v1/auth/me
    throw new Error('Not implemented');
  },
};
