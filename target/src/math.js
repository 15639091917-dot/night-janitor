// Sample target repo the night crew looks after.
export function add(a, b) {
  return a + b;
}

export function multiply(a, b) {
  return a * b;
}

export function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

// TODO: add divide() with a zero guard
