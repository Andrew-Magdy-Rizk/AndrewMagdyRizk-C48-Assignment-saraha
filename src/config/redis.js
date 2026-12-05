import { createClient } from 'redis';
export async function connectRedis(url) {
  if (!url) return null;
  const client = createClient({ url });
  client.on('error', () => {});
  try { await client.connect(); return client; } catch { return null; }
}
