import {
  createDelivery as saveDelivery,
  getDelivery,
  listDeliveries as listStoredDeliveries,
  updateDelivery,
} from '../store.js';

export function createDelivery({ event, endpoint, payload = {} }) {
  if (!event) throw new Error('event is required');
  if (!endpoint) throw new Error('endpoint is required');

  return saveDelivery({ event, endpoint, payload });
}

export function retrieveDelivery(id) {
  return getDelivery(id);
}

export function listDeliveries() {
  return listStoredDeliveries();
}

export function replayDelivery(id) {
  const delivery = getDelivery(id);
  if (!delivery) return null;

  return updateDelivery(id, {
    status: 'pending',
    attempt: delivery.attempt + 1,
  });
}

export function markDelivered(id) {
  return updateDelivery(id, { status: 'delivered' });
}
