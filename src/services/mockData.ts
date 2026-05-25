import type { User } from '../types/user';
import type { UserStatus } from '../types/user';

const firstNames = ['Grace','James','Oluwaseun','Chidi','Amaka','Emeka','Funmi','Tobi','Ngozi','Kola','Ada','Taiwo','Yemi','Bello','Sola','Tunde','Chiamaka','Uche','Chisom','Nkechi','Femi','Wale','Biodun','Seun','Dami','Remi','Lola','Temi','Joke','Dolapo','Segun','Bisi','Kunle','Bamidele','Folake','Shade','Tope','Lanre','Gbemi','Bunmi','Dotun','Gboyega','Gbenga','Bosede','Fola','Dayo','Rotimi','Leke','Olusola','Adaeze'];
const lastNames = ['Effiom','Ugochi','Adekoya','Okonkwo','Okafor','Babatunde','Adesanya','Johnson','Williams','Brown','Davis','Miller','Wilson','Moore','Taylor','Anderson','Thomas','Jackson','White','Harris','Martin','Thompson','Garcia','Martinez','Robinson','Clark','Rodriguez','Lewis','Lee','Walker','Hall','Allen','Young','Hernandez','King','Wright','Lopez','Hill','Scott','Green','Adams','Baker','Gonzalez','Nelson','Carter','Mitchell','Perez','Roberts','Turner','Phillips'];
const orgs = ['Lendsqr','Irorun','Lendstar','Mifos','Paystack','Flutterwave','Kuda','VBank','Carbon','Fairmoney','PalmCredit','Branch','Renmoney','QuickCheck','Aella Credit','Page Financials','Creditville','Zedvance','Baobab','Accion'];
const genders = ['Male','Female'];
const statusWeightsBase: UserStatus[] = ['active','active','active','inactive','inactive','pending','blacklisted'];
const employmentStatuses = ['Employed','Self-Employed','Unemployed','Student'];
const educationLevels = ['B.Sc','M.Sc','HND','OND','Ph.D','SSCE'];
const sectors = ['FinTech','EdTech','HealthTech','Agriculture','Real Estate','Media','Technology','Finance','Education','Healthcare'];

const rand = <T>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];
const randNum = (min: number, max: number): number => Math.floor(Math.random() * (max - min + 1)) + min;
const randPhone = (): string => `080${randNum(10000000, 99999999)}`;
const randAccNum = (): string => `${randNum(1000000000, 9999999999)}`;
const randBvn = (): string => `${randNum(10000000000, 99999999999)}`;
const randIncome = (): string => `₦${randNum(20000, 500000).toLocaleString()}.00`;

const randDate = (): string => {
  const start = new Date(2019, 0, 1);
  const end = new Date(2023, 11, 31);
  const date = new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' });
};

const avatars = [
  'https://randomuser.me/api/portraits/women/1.jpg',
  'https://randomuser.me/api/portraits/men/1.jpg',
  'https://randomuser.me/api/portraits/women/2.jpg',
  'https://randomuser.me/api/portraits/men/2.jpg',
  'https://randomuser.me/api/portraits/women/3.jpg',
  'https://randomuser.me/api/portraits/men/3.jpg',
];

const generateUser = (index: number): User => {
  const firstName = rand(firstNames);
  const lastName = rand(lastNames);
  const orgName = rand(orgs);
  const gender = rand(genders);

  return {
    id: `user-${index + 1}`,
    orgName,
    userName: `${firstName.toLowerCase()}${lastName.toLowerCase()}${randNum(1, 99)}`,
    email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}${randNum(1, 99)}@gmail.com`,
    phoneNumber: randPhone(),
    createdAt: randDate(),
    status: rand(statusWeightsBase),
    accountBalance: `₦${randNum(100, 999999).toLocaleString()}.00`,
    accountNumber: randAccNum(),
    tier: randNum(1, 3),
    profile: {
      firstName,
      lastName,
      phoneNumber: randPhone(),
      avatar: rand(avatars),
      gender,
      bvn: randBvn(),
      address: `${randNum(1, 120)} ${rand(['Allen Ave','Awolowo Road','Broad Street','Marina','Victoria Island','Lekki Phase 1','Surulere','Ikoyi'])}, Lagos`,
      currency: 'NGN',
    },
    guarantor: {
      firstName: rand(firstNames),
      lastName: rand(lastNames),
      phoneNumber: randPhone(),
      address: `${randNum(1, 50)} ${rand(['Ikeja','Ajah','Yaba','Gbagada'])}, Lagos`,
      gender: rand(genders),
      relationship: rand(['Sibling','Friend','Spouse','Parent','Colleague']),
    },
    socials: {
      twitter: `@${firstName.toLowerCase()}${randNum(1, 999)}`,
      facebook: `${firstName} ${lastName}`,
      instagram: `@${firstName.toLowerCase()}_${lastName.toLowerCase()}`,
    },
    education: {
      level: rand(educationLevels),
      employmentStatus: rand(employmentStatuses),
      sector: rand(sectors),
      duration: `${randNum(1, 10)} years`,
      officeEmail: `${firstName.toLowerCase()}@${orgName.toLowerCase().replace(/\s/g,'')}.com`,
      monthlyIncome: [randIncome(), randIncome()],
      loanRepayment: randIncome(),
    },
  };
};

let cachedUsers: User[] | null = null;

export const generateMockUsers = (): User[] => {
  if (cachedUsers) return cachedUsers;
  // Use seeded approach for consistency
  const users: User[] = [];
  for (let i = 0; i < 500; i++) {
    users.push(generateUser(i));
  }
  cachedUsers = users;
  return users;
};

export const getMockStats = () => {
  const users = generateMockUsers();
  return {
    totalUsers: users.length,
    activeUsers: users.filter(u => u.status === 'active').length,
    usersWithLoans: Math.floor(users.length * 0.4),
    usersWithSavings: Math.floor(users.length * 0.6),
  };
};
