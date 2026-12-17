const DB_NAME = "gracevoice_tts_cache_v1";
const STORE_NAME = "audio_clips";
const DB_VERSION = 1;
const MAX_CACHED_CLIPS = 150;

interface CachedAudioEntry {
  key: string;
  blob: Blob;
  engineUsed: string;
  savedAt: number;
  lastUsedAt: number;
}

function openAudioDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === "undefined") {
      reject(new Error("IndexedDB unavailable"));
      return;
    }
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        const store = db.createObjectStore(STORE_NAME, { keyPath: "key" });
        store.createIndex("lastUsedAt", "lastUsedAt", { unique: false });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error || new Error("IndexedDB open error"));
  });
}

export async function getCachedAudioBlob(
  key: string
): Promise<{ blob: Blob; engineUsed: string } | null> {
  try {
    const db = await openAudioDb();
    return await new Promise((resolve) => {
      const tx = db.transaction(STORE_NAME, "readwrite");
      const store = tx.objectStore(STORE_NAME);
      const getReq = store.get(key);
      getReq.onsuccess = () => {
        const entry = getReq.result as CachedAudioEntry | undefined;
        if (!entry || !entry.blob) {
          resolve(null);
          return;
        }
        // Touch LRU timestamp
        entry.lastUsedAt = Date.now();
        store.put(entry);
        resolve({ blob: entry.blob, engineUsed: entry.engineUsed || "cached" });
      };
      getReq.onerror = () => resolve(null);
    });
  } catch {
    return null;
  }
}

export async function setCachedAudioBlob(
  key: string,
  blob: Blob,
  engineUsed: string
): Promise<void> {
  try {
    const db = await openAudioDb();
    await new Promise<void>((resolve) => {
      const tx = db.transaction(STORE_NAME, "readwrite");
      const store = tx.objectStore(STORE_NAME);
      const now = Date.now();
      const entry: CachedAudioEntry = {
        key,
        blob,
        engineUsed,
        savedAt: now,
        lastUsedAt: now,
      };
      store.put(entry);

      // Prune oldest entries if exceeding cap
      const countReq = store.count();
      countReq.onsuccess = () => {
        const excess = countReq.result - MAX_CACHED_CLIPS;
        if (excess <= 0) return;
        const idx = store.index("lastUsedAt");
        let deleted = 0;
        const cursorReq = idx.openCursor();
        cursorReq.onsuccess = () => {
          const cursor = cursorReq.result;
          if (cursor && deleted < excess) {
            cursor.delete();
            deleted += 1;
            cursor.continue();
          }
        };
      };

      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    });
  } catch {
    // Gracefully ignore quota or private-mode IndexedDB errors
  }
}

export async function getCachedAudioCount(): Promise<number> {
  try {
    const db = await openAudioDb();
    return await new Promise((resolve) => {
      const tx = db.transaction(STORE_NAME, "readonly");
      const req = tx.objectStore(STORE_NAME).count();
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(0);
    });
  } catch {
    return 0;
  }
}
