import {
  createUser as saveUser,
  getUser,
  listUsers as listStoredUsers,
} from '../store.js';

export function createUser({ email, name }) {
  if (!email) throw new Error('email is required');
  if (!name) throw new Error('name is required');

  return saveUser({ email, name });
}

export function retrieveUser(id) {
  return getUser(id);
}

export function listUsers() {
  return listStoredUsers();
}
