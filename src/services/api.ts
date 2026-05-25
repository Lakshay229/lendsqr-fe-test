import { generateMockUsers } from './mockData';
import type { User } from '../types/user';

export const fetchUsers = async (): Promise<User[]> => {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 800));
  return generateMockUsers();
};

export const fetchUserById = async (id: string): Promise<User | undefined> => {
  await new Promise(resolve => setTimeout(resolve, 300));
  const users = generateMockUsers();
  return users.find(u => u.id === id);
};
