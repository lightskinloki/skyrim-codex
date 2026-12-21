import {
  type WorkerLayerBatchPayload,
  type WorkerLayerBatchResultItem,
  type WorkerRawPixels,
  processPortraitLayerBatch,
} from "./portraitPalette";

const MAX_RAW_STORE = 64;
const rawStore = new Map<string, WorkerRawPixels>();

interface WorkerUpload {
  url: string;
  width: number;
  height: number;
  buffer: ArrayBuffer;
}

interface WorkerRequestMessage {
  id: number;
  uploads: WorkerUpload[];
  payload: WorkerLayerBatchPayload;
}

function setRawEntry(url: string, entry: WorkerRawPixels): void {
  if (rawStore.has(url)) rawStore.delete(url);
  rawStore.set(url, entry);
  while (rawStore.size > MAX_RAW_STORE) {
    const oldest = rawStore.keys().next().value;
    if (oldest !== undefined) rawStore.delete(oldest);
    else break;
  }
}

function getRawEntry(url: string): WorkerRawPixels | undefined {
  const hit = rawStore.get(url);
  if (hit) {
    rawStore.delete(url);
    rawStore.set(url, hit);
  }
  return hit;
}

self.onmessage = (event: MessageEvent<WorkerRequestMessage>) => {
  const { id, uploads, payload } = event.data;
  try {
    for (const u of uploads) {
      setRawEntry(u.url, {
        data: new Uint8ClampedArray(u.buffer),
        width: u.width,
        height: u.height,
      });
    }

    // Touch referenced keys to keep active layers hot in the LRU
    getRawEntry(payload.baseUrl);
    if (payload.tuckedUrl) getRawEntry(payload.tuckedUrl);
    if (payload.earOverlayUrl) getRawEntry(payload.earOverlayUrl);
    for (const job of payload.jobs) getRawEntry(job.url);

    const results: WorkerLayerBatchResultItem[] = processPortraitLayerBatch({
      ...payload,
      rawMap: rawStore,
    });

    const transferables: Transferable[] = [];
    for (const item of results) {
      if (item.data && item.data.buffer instanceof ArrayBuffer) {
        transferables.push(item.data.buffer);
      }
    }

    (self as unknown as { postMessage: (msg: unknown, transfer?: Transferable[]) => void }).postMessage(
      { id, results },
      transferables
    );
  } catch (err) {
    (self as unknown as { postMessage: (msg: unknown) => void }).postMessage({
      id,
      error: err instanceof Error ? err.message : String(err),
    });
  }
};
