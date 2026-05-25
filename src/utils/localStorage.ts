import type { User } from '../types/user';

const USERS_KEY = 'lendsqr_users';
const SELECTED_USER_KEY = 'lendsqr_selected_user';

export const saveUsers = (users: User[]): void => {
  try {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  } catch (error) {
    console.error('Error saving users to localStorage:', error);
  }
};

export const getUsers = (): User[] | null => {
  try {
    const stored = localStorage.getItem(USERS_KEY);
    return stored ? JSON.parse(stored) : null;
  } catch (error) {
    console.error('Error retrieving users from localStorage:', error);
    return null;
  }
};

export const saveSelectedUser = (user: User): void => {
  try {
    localStorage.setItem(SELECTED_USER_KEY, JSON.stringify(user));
  } catch (error) {
    console.error('Error saving selected user:', error);
  }
};

export const getSelectedUser = (): User | null => {
  try {
    const stored = localStorage.getItem(SELECTED_USER_KEY);
    return stored ? JSON.parse(stored) : null;
  } catch (error) {
    console.error('Error retrieving selected user:', error);
    return null;
  }
};

export const clearSelectedUser = (): void => {
  localStorage.removeItem(SELECTED_USER_KEY);
};
