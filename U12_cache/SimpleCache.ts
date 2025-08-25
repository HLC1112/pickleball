export interface ICache<K, V> {
  get(key: K): V | undefined;
  set(key: K, value: V, ttl?: number): void;
  remove(key: K): void;
  clear(): void;
}

export class SimpleCache<K, V> implements ICache<K, V> {
  private store = new Map<K, { val: V; exp?: number }>();

  get(key: K) {
    const e = this.store.get(key);
    if (!e) return undefined;
    if (e.exp && e.exp < Date.now()) { this.store.delete(key); return undefined; }
    return e.val;
  }

  set(key: K, value: V, ttl?: number) {
    this.store.set(key, { val: value, exp: ttl ? Date.now() + ttl * 1_000 : undefined });
  }

  remove(key: K) { this.store.delete(key); }
  clear()        { this.store.clear(); }
}

const globalCache = new SimpleCache<string, unknown>();
export default globalCache;
