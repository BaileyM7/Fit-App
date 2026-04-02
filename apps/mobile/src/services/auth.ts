import AsyncStorage from '@react-native-async-storage/async-storage';
import type { User } from '@gerk/shared';
import { post, get } from './api';

const AUTH_TOKEN_KEY = '@gerk/auth-token';
const REFRESH_TOKEN_KEY = '@gerk/refresh-token';

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

interface AuthResponse {
  user: User;
  session: {
    accessToken: string;
    refreshToken: string;
  };
}

export const authService = {
  async signup(
    email: string,
    password: string,
    displayName: string,
  ): Promise<{ user: User; tokens: AuthTokens }> {
    const data = await post<AuthResponse>('/auth/signup', {
      email,
      password,
      displayName,
    });
    const tokens: AuthTokens = {
      accessToken: data.session.accessToken,
      refreshToken: data.session.refreshToken,
    };
    await authService.saveTokens(tokens);
    return { user: data.user, tokens };
  },

  async login(
    email: string,
    password: string,
  ): Promise<{ user: User; tokens: AuthTokens }> {
    const data = await post<AuthResponse>('/auth/login', {
      email,
      password,
    });
    const tokens: AuthTokens = {
      accessToken: data.session.accessToken,
      refreshToken: data.session.refreshToken,
    };
    await authService.saveTokens(tokens);
    return { user: data.user, tokens };
  },

  async logout(): Promise<void> {
    try {
      await post<void>('/auth/logout');
    } catch {
      // Ignore errors on logout — we clear tokens regardless
    }
    await authService.clearTokens();
  },

  async getMe(): Promise<User> {
    const user = await get<User>('/auth/me');
    return user;
  },

  async saveTokens(tokens: AuthTokens): Promise<void> {
    await AsyncStorage.multiSet([
      [AUTH_TOKEN_KEY, tokens.accessToken],
      [REFRESH_TOKEN_KEY, tokens.refreshToken],
    ]);
  },

  async getStoredToken(): Promise<string | null> {
    return AsyncStorage.getItem(AUTH_TOKEN_KEY);
  },

  async clearTokens(): Promise<void> {
    await AsyncStorage.multiRemove([AUTH_TOKEN_KEY, REFRESH_TOKEN_KEY]);
  },
};
