import { openDB } from 'idb';

export type StorageAdapter = { kind: 'idb' | 'memory'; load: () => Promise<unknown>; save: (data: unknown) => Promise<void> };

export function createIdbAdapter(name = 'math-garden'): StorageAdapter {
  let dbp: ReturnType<typeof openDB> | null = null;
  const db = () => (dbp ??= openDB(name, 1, { upgrade: (d) => { d.createObjectStore('kv'); } }));
  return {
    kind: 'idb',
    load: async () => (await db()).get('kv', 'progress'),
    save: async (data) => { await (await db()).put('kv', data, 'progress'); },
  };
}

export function createMemoryAdapter(): StorageAdapter {
  let mem: unknown;
  return { kind: 'memory', load: async () => mem, save: async (d) => { mem = structuredClone(d); } };
}
