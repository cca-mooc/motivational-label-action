export function pickRandom<T>(items: T[]): T {
  if (items.length === 0) {
    throw new Error("No items available to choose from.");
  }

  const index = Math.floor(Math.random() * items.length);
  return items[index];
}
