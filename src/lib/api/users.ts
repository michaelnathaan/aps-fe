import { cleanParams } from '../utils/format';
import apiClient from './api-client';
import { User, ListParams, PaginatedResponse } from '@/lib/types';

export const getUsers = (params?: ListParams) =>
  apiClient.get<User[]>("/api/users", {
    params: cleanParams(params),
  });

export const getUserById = (id: number) =>
  apiClient.get<User>(`/api/users/${id}`);

export const createUser = (data: Partial<User>) =>
  apiClient.post<User>('/api/users', data);

export const updateUser = (id: number, data: Partial<User>) =>
  apiClient.patch<User>(`/api/users/${id}`, data);

export const deleteUser = (id: number) =>
  apiClient.delete(`/api/users/${id}`);