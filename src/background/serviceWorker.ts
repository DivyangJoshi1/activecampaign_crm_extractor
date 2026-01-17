import type { StorageSchema, Message } from "../types/model";

const LOCK_KEY = "write_lock";

chrome.runtime.onMessage.addListener(async (msg: Message) => {
  if (msg.type !== "EXTRACT_RESULT") return;

  const now = Date.now();
  const { write_lock } = await chrome.storage.local.get(LOCK_KEY);
  if (write_lock && now - (write_lock as number) < 3000) return;

  await chrome.storage.local.set({ write_lock: now });

  const result = await chrome.storage.local.get("activecampaign_data");
  const store: StorageSchema = (result.activecampaign_data as StorageSchema) || {
    contacts: [],
    deals: [],
    tasks: [],
    lastSync: 0
  };

  if (msg.view && msg.data) {
    store[msg.view] = msg.data as any;
  }
  store.lastSync = now;

  await chrome.storage.local.set({ activecampaign_data: store });
  await chrome.storage.local.remove(LOCK_KEY);
});
