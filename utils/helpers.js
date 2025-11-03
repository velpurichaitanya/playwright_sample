// Reusable utility functions
export function randomEmail() {
  const rand = Math.floor(Math.random() * 10000);
  return `user${rand}@example.com`;
}

export function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
