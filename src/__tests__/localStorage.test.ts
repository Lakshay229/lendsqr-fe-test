import { describe, it, expect, beforeEach } from 'vitest';
import { saveSelectedUser, getSelectedUser, clearSelectedUser, saveUsers, getUsers } from '../utils/localStorage';
import type { User } from '../types/user';

const mockUser: User = {
  id: 'user-1',
  orgName: 'TestOrg',
  userName: 'testuser',
  email: 'test@example.com',
  phoneNumber: '08012345678',
  createdAt: 'Jan 1, 2023',
  status: 'active',
  accountBalance: '₦50,000.00',
  accountNumber: '1234567890',
  tier: 2,
  profile: {
    firstName: 'Test',
    lastName: 'User',
    phoneNumber: '08012345678',
    avatar: 'https://example.com/avatar.jpg',
    gender: 'Male',
    bvn: '12345678901',
    address: '1 Test St, Lagos',
    currency: 'NGN',
  },
  guarantor: {
    firstName: 'Guarantor',
    lastName: 'Person',
    phoneNumber: '08087654321',
    address: '2 Guarantor St, Lagos',
    gender: 'Female',
    relationship: 'Friend',
  },
  socials: { twitter: '@testuser', facebook: 'Test User', instagram: '@test_user' },
  education: {
    level: 'B.Sc',
    employmentStatus: 'Employed',
    sector: 'FinTech',
    duration: '3 years',
    officeEmail: 'test@company.com',
    monthlyIncome: ['₦50,000.00', '₦80,000.00'],
    loanRepayment: '₦15,000.00',
  },
};

describe('localStorage utilities', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('saves and retrieves selected user', () => {
    saveSelectedUser(mockUser);
    const retrieved = getSelectedUser();
    expect(retrieved).not.toBeNull();
    expect(retrieved?.id).toBe('user-1');
    expect(retrieved?.userName).toBe('testuser');
  });

  it('returns null when no selected user is stored', () => {
    const result = getSelectedUser();
    expect(result).toBeNull();
  });

  it('clears selected user correctly', () => {
    saveSelectedUser(mockUser);
    clearSelectedUser();
    expect(getSelectedUser()).toBeNull();
  });

  it('saves and retrieves users array', () => {
    const users = [mockUser, { ...mockUser, id: 'user-2', userName: 'user2' }];
    saveUsers(users);
    const retrieved = getUsers();
    expect(retrieved).not.toBeNull();
    expect(retrieved?.length).toBe(2);
    expect(retrieved?.[0].id).toBe('user-1');
  });

  it('returns null from getUsers when nothing stored', () => {
    expect(getUsers()).toBeNull();
  });

  it('overwrites previously stored user', () => {
    saveSelectedUser(mockUser);
    const updatedUser = { ...mockUser, userName: 'updatedUser' };
    saveSelectedUser(updatedUser);
    const retrieved = getSelectedUser();
    expect(retrieved?.userName).toBe('updatedUser');
  });
});
