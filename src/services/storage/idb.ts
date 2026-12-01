// Tiny promise wrapper around IndexedDB (no dependency).
// One database, a handful of object stores, simple get/put/delete/all.

const DB_NAME = "zeke-world";
const DB_VERSION = 1;
export const STORES = ["kv", "events", "blobs"] as const;
export type StoreName = (typeof STORES)[number];

let dbPromise: Promise<IDBDatabase> | null = null;

function open(): Promise<IDBDatabase> {
  if (typeof indexedDB === "undefined") return Promise.reject(new Error("IndexedDB unavailable"));
  if (!dbPromise) {
    dbPromise = new Promise((resolve, reject) => {
      const req = indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains("kv")) db.createObjectStore("kv");
        if (!db.objectStoreNames.contains("events")) db.createObjectStore("events", { autoIncrement: true });
        if (!db.objectStoreNames.contains("blobs")) db.createObjectStore("blobs");
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
    dbPromise.catch(() => (dbPromise = null));
  }
  return dbPromise;
}

function run<T>(store: StoreName, mode: IDBTransactionMode, fn: (s: IDBObjectStore) => IDBRequest<T>): Promise<T> {
  return open().then(
    (db) =>
      new Promise<T>((resolve, reject) => {
        const tx = db.transaction(store, mode);
        const req = fn(tx.objectStore(store));
        tx.oncomplete = () => resolve(req.result);
        tx.onerror = () => reject(tx.error);
        tx.onabort = () => reject(tx.error);
      }),
  );
}

export const idb = {
  get<T>(store: StoreName, key: IDBValidKey) {
    return run<T | undefined>(store, "readonly", (s) => s.get(key) as IDBRequest<T | undefined>);
  },
  put(store: StoreName, value: unknown, key?: IDBValidKey) {
    return run(store, "readwrite", (s) => s.put(value, key));
  },
  delete(store: StoreName, key: IDBValidKey) {
    return run(store, "readwrite", (s) => s.delete(key));
  },
  clear(store: StoreName) {
    return run(store, "readwrite", (s) => s.clear());
  },
  all<T>(store: StoreName) {
    return run<T[]>(store, "readonly", (s) => s.getAll() as IDBRequest<T[]>);
  },
  keys(store: StoreName) {
    return run<IDBValidKey[]>(store, "readonly", (s) => s.getAllKeys());
  },
};
