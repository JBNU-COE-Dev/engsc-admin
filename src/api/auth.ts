import { apiClient } from './client';
import { ChangePasswordRequest, LoginRequest, LoginResponse, VerifyResponse } from '@/types';

export const authApi = {
  // 로그인
  login: async (credentials: LoginRequest): Promise<LoginResponse> => {
    const response = await apiClient.post<LoginResponse>('/api/auth/login', credentials);
    return response.data;
  },

  // Google 로그인 (관리자 권한을 받은 회원)
  googleLogin: async (idToken: string): Promise<LoginResponse> => {
    const response = await apiClient.post<LoginResponse>('/api/auth/admin/google', { idToken });
    return response.data;
  },

  // 로그아웃
  logout: async (): Promise<void> => {
    await apiClient.post('/api/auth/logout');
  },

  // 비밀번호 변경 (기존 토큰은 무효화되고 새 토큰을 받는다)
  changePassword: async (data: ChangePasswordRequest): Promise<LoginResponse> => {
    const response = await apiClient.post<LoginResponse>('/api/auth/admin/password', data);
    return response.data;
  },

  // 토큰 검증 (유효하지 않으면 null)
  verifyToken: async (): Promise<VerifyResponse | null> => {
    try {
      const response = await apiClient.get<VerifyResponse>('/api/auth/verify');
      return response.data;
    } catch {
      return null;
    }
  },
};
