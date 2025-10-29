// app/api/accounts/_db.ts
type User = {
  id: string;
  name: string;
  email: string;
  password: string;
  bit_status: boolean;
  createdAt: string;
  bio?: string;
};

const users: Map<string, User> = new Map();

export function findUserByEmail(email: string): User | undefined {
  for (const u of users.values()) {
    if (u.email.toLowerCase() === email.toLowerCase()) return u;
  }
  return undefined;
}

export function addUser(user: User) {
  users.set(user.id, user);
}

export function updateUserById(id: string, patch: Partial<User>) {
  const u = users.get(id);
  if (!u) return null;
  const updated = { ...u, ...patch };
  users.set(id, updated);
  return updated;
}

export function softDeleteUser(id: string) {
  return updateUserById(id, { bit_status: false });
}

export { users };