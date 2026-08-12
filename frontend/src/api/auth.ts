import { api } from './client';
import type { User } from './types';

export function register(data: { name: string; email: string; password: string }) {
  return api.post<{ user: User }>('/auth/register', data);
}

export function login(data: { email: string; password: string }) {
  return api.post<{ user: User }>('/auth/login', data);
}

export function logout() {
  return api.post<void>('/auth/logout');
}

export function me() {
  return api.get<{ user: User }>('/auth/me');
}
