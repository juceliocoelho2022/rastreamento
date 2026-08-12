import { api } from './client';
import type { User } from './types';

export function updateMe(name: string) {
  return api.patch<{ user: User }>('/users/me', { name });
}
