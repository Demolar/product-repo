const deliveries = new Map();
const users = new Map();

let deliveryCounter = 0;
let userCounter = 0;

function nextDeliveryId() {
  deliveryCounter += 1;
  return `dlv_${String(deliveryCounter).padStart(4, '0')}`;
}

function nextUserId() {
  userCounter += 1;
  return `usr_${String(userCounter).padStart(4, '0')}`;
}

export function createDelivery({ event, endpoint, payload = {} }) {
  const delivery = {
    id: nextDeliveryId(),
    event,
    endpoint,
    payload,
    status: 'pending',
    attempt: 1,
    created: new Date().toISOString(),
  };

  deliveries.set(delivery.id, delivery);
  return delivery;
}

export function getDelivery(id) {
  return deliveries.get(id) ?? null;
}

export function listDeliveries() {
  return [...deliveries.values()];
}

export function updateDelivery(id, changes) {
  const delivery = deliveries.get(id);
  if (!delivery) return null;

  const updated = { ...delivery, ...changes };
  deliveries.set(id, updated);
  return updated;
}

export function createUser({ email, name }) {
  const user = {
    id: nextUserId(),
    email,
    name,
    created: new Date().toISOString(),
  };

  users.set(user.id, user);
  return user;
}

export function getUser(id) {
  return users.get(id) ?? null;
}

export function listUsers() {
  return [...users.values()];
}

export function resetStore() {
  deliveries.clear();
  users.clear();
  deliveryCounter = 0;
  userCounter = 0;
}
