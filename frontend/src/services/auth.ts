import { request } from './api';

export interface User {
  name: string;
  email: string;
  isModerator: boolean;
}

export interface Credentials {
  email: string;
  password: string;
}

export interface Registration extends Credentials {
  name: string;
}

interface UserResponse<T> {
  user: T;
}

export async function getCurrentUser(): Promise<User | null> {
  const { user } = await request<UserResponse<User | null>>('/auth/me');
  return user;
}

export async function login(credentials: Credentials): Promise<User> {
  const { user } = await request<UserResponse<User>>('/auth/login', {
    method: 'POST',
    body: credentials,
  });
  return user;
}

export async function register(registration: Registration): Promise<User> {
  const { user } = await request<UserResponse<User>>('/auth/register', {
    method: 'POST',
    body: registration,
  });
  return user;
}

export function logout(): Promise<void> {
  return request('/auth/logout', { method: 'POST' });
}
