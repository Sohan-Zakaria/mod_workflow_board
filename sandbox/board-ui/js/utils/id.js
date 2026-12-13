let counter = 0;

export function createId(prefix = 'card') {
  counter += 1;
  const stamp = Date.now().toString(36);
  const random = Math.random().toString(36).slice(2, 7);
  return `${prefix}_${stamp}_${counter.toString(36)}_${random}`;
}

export function resetIdCounter() {
  counter = 0;
}
