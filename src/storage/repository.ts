import type { StorageSchema } from "../types/model";

export async function deleteItem(view: keyof Omit<StorageSchema, 'lastSync'>, id: string) {
  const res = await chrome.storage.local.get("activecampaign_data");
  const defaultData: StorageSchema = {
    contacts: [],
    deals: [],
    tasks: [],
    lastSync: 0
  };
  const data: StorageSchema = (res.activecampaign_data as StorageSchema) || defaultData;
  
  // @ts-ignore - Type narrowing is complex here
  data[view] = data[view].filter((item: any) => item.id !== id);
  await chrome.storage.local.set({ activecampaign_data: data });
}

export function exportCSV(items: any[], filename: string) {
  if (!items.length) return;
  
  const headers = Object.keys(items[0]);
  const csv = [
    headers.join(","),
    ...items.map(item => 
      headers.map(h => {
        const val = item[h];
        if (Array.isArray(val)) return `"${val.join("; ")}"`;
        return `"${String(val).replace(/"/g, '""')}"`;
      }).join(",")
    )
  ].join("\n");
  
  downloadFile(csv, `${filename}.csv`, "text/csv");
}

export function exportJSON(items: any[], filename: string) {
  const json = JSON.stringify(items, null, 2);
  downloadFile(json, `${filename}.json`, "application/json");
}

function downloadFile(content: string, filename: string, mimeType: string) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}
