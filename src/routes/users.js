import {
  createUser as saveUser,
  getUser,
  listUsers as listStoredUsers,
} from '../store.js';

export function createUser({ email, name, role = 'member', status = 'active' }) {
  if (!email) throw new Error('email is required');
  if (!name) throw new Error('name is required');

  const user = saveUser({ email, name });
  return { ...user, role, status };
}

export function retrieveUser(id) {
  return getUser(id);
}

export function listUsers() {
  return listStoredUsers();
}
