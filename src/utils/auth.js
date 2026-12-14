export const USERS_KEY = 'elossence_users';
export const CURRENT_USER_KEY = 'elossence_current_user';
export const SESSION_KEY = 'elossence_session';

export const DEFAULT_LOCAL_USERS = [
  {
    id: 'usr-1',
    name: 'Jagrit Bansal',
    email: 'demo@elossence.com',
    password: 'password123',
    role: 'Inner Circle Member',
    registeredAt: '2026-10-25',
  },
];

export function getUsers() {
  try {
    const raw = localStorage.getItem(USERS_KEY);
    if (!raw) {
      const initialUsers =
        DEFAULT_LOCAL_USERS && DEFAULT_LOCAL_USERS.length
          ? DEFAULT_LOCAL_USERS
          : [
              {
                name: 'Jagrit Bansal',
                email: 'demo@elossence.com',
                password: 'password123',
                role: 'Inner Circle Member',
              },
            ];
      localStorage.setItem(USERS_KEY, JSON.stringify(initialUsers));
      return initialUsers;
    }
    return JSON.parse(raw) || [];
  } catch {
    return DEFAULT_LOCAL_USERS || [];
  }
}

export function saveUsers(users) {
  try {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  } catch (e) {
    console.warn('Storage error:', e);
  }
}

export function getCurrentUser() {
  try {
    const raw = localStorage.getItem(CURRENT_USER_KEY);
    if (raw) return JSON.parse(raw);
    const email = localStorage.getItem(SESSION_KEY);
    if (email) {
      const found = getUsers().find(
        (u) => u.email.toLowerCase() === email.toLowerCase()
      );
      if (found) {
        const uObj = { name: found.name, email: found.email };
        localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(uObj));
        return uObj;
      }
    }
  } catch {
    return null;
  }
  return null;
}

export function setSessionUser(user) {
  const sessionData = { name: user.name, email: user.email };
  localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(sessionData));
  localStorage.setItem(SESSION_KEY, user.email);
}

export function clearSessionUser() {
  localStorage.removeItem(CURRENT_USER_KEY);
  localStorage.removeItem(SESSION_KEY);
}

export function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}
