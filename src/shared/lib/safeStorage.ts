export type StorageLike = Pick<Storage, "getItem" | "setItem" | "removeItem">;

class MemoryStorage implements StorageLike {
  private map = new Map<string, string>();
  getItem(key: string): string | null {
    return this.map.get(key) ?? null;
  }
  setItem(key: string, value: string): void {
    this.map.set(key, value);
  }
  removeItem(key: string): void {
    this.map.delete(key);
  }
}

const memoryStorage = new MemoryStorage();

export function getBrowserStorage(): StorageLike {
  if (typeof window === "undefined") return memoryStorage;
  try {
    return window.localStorage;
  } catch {
    return memoryStorage;
  }
}

