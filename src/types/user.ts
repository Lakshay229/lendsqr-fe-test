export type UserStatus = 'active' | 'inactive' | 'pending' | 'blacklisted';

export interface UserProfile {
  firstName: string;
  lastName: string;
  phoneNumber: string;
  avatar: string;
  gender: string;
  bvn: string;
  address: string;
  currency: string;
}

export interface UserGuarantor {
  firstName: string;
  lastName: string;
  phoneNumber: string;
  address: string;
  gender: string;
  relationship: string;
}

export interface UserAccount {
  bank: string;
  accountNumber: string;
  accountName: string;
}

export interface UserSocials {
  twitter: string;
  facebook: string;
  instagram: string;
}

export interface UserEducation {
  level: string;
  employmentStatus: string;
  sector: string;
  duration: string;
  officeEmail: string;
  monthlyIncome: [string, string];
  loanRepayment: string;
}

export interface User {
  id: string;
  orgName: string;
  userName: string;
  email: string;
  phoneNumber: string;
  createdAt: string;
  status: UserStatus;
  profile: UserProfile;
  guarantor: UserGuarantor;
  accountBalance: string;
  accountNumber: string;
  socials: UserSocials;
  education: UserEducation;
  tier: number;
}
