export type UserRecord = {
  name: string;
  email: string;
  password: string;
  role: 'admin' | 'member';
};

const USERS_KEY = 'tm_users';
const TOKEN_KEY = 'token';
const USER_KEY = 'user';
const REMEMBER_EMAIL_KEY = 'remember_email';

function loadUsers(): UserRecord[] {
  try {
    const raw = localStorage.getItem(USERS_KEY);
    return raw ? (JSON.parse(raw) as UserRecord[]) : [];
  } catch {
    return [];
  }
}

function saveUsers(users: UserRecord[]) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export function ensureSeedAdmin() {
  const users = loadUsers();
  if (!users.some(u => u.email === 'admin@taskmaster.com')) {
    users.push({
      name: 'Admin User',
      email: 'admin@taskmaster.com',
      password: 'admin123',
      role: 'admin'
    });
    saveUsers(users);
  }
}

export function isEmailTaken(email: string): boolean {
  const users = loadUsers();
  return users.some(u => u.email.toLowerCase() === email.toLowerCase());
}

export function registerUser(record: Omit<UserRecord, 'role'> & { role?: UserRecord['role'] }): void {
  const users = loadUsers();
  const email = record.email.trim().toLowerCase();
  if (users.some(u => u.email.toLowerCase() === email)) {
    throw new Error('Email already registered');
  }
  const newUser: UserRecord = {
    name: record.name.trim(),
    email,
    password: record.password,
    role: record.role ?? 'member'
  };
  users.push(newUser);
  saveUsers(users);
}

export async function authenticate(email: string, password: string) {
  ensureSeedAdmin();
  const users = loadUsers();
  const found = users.find(u => u.email.toLowerCase() === email.toLowerCase());
  await new Promise(r => setTimeout(r, 500));
  if (!found || found.password !== password) {
    throw new Error('Invalid credentials');
  }
  const token = 'demo-token-' + Date.now();
  localStorage.setItem(TOKEN_KEY, token);
  localStorage.setItem(USER_KEY, JSON.stringify({ name: found.name, email: found.email, role: found.role }));
  return token;
}

export function logout() {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
}

export function rememberEmail(email: string | null) {
  if (!email) {
    localStorage.removeItem(REMEMBER_EMAIL_KEY);
  } else {
    localStorage.setItem(REMEMBER_EMAIL_KEY, email);
  }
}

export function getRememberedEmail(): string {
  return localStorage.getItem(REMEMBER_EMAIL_KEY) || '';
}


