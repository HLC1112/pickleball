import cache from "@/U12_cache/SimpleCache";

/** 通用包装：命中即返，miss 时执行 fetcher 并写入缓存 */
export async function getWithCache<T>(
  key: string,
  fetcher: () => Promise<T>,
  ttl = 60           // 秒；0 或 undefined = 不过期
): Promise<T> {
  const hit = cache.get(key) as T | undefined;
  if (hit !== undefined) return hit;
  const fresh = await fetcher();
  cache.set(key, fresh, ttl);
  return fresh;
}
