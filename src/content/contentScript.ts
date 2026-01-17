import { detectView } from "./viewDetector";
import { extractContacts, extractDeals, extractTasks } from "./extractor";
import { showStatus } from "./statusIndicator";
import { autoScroll } from "./pagination";
import type { Message } from "../types/model";

chrome.runtime.onMessage.addListener(async (msg: Message) => {
  if (msg.type !== "EXTRACT_NOW") return;

  try {
    showStatus("Extracting...");
    const view = detectView();
    let data: any[] = [];
    await autoScroll('[data-test="virtual-list"]');
    if (view === "contacts") data = extractContacts();
    if (view === "deals") data = extractDeals();
    if (view === "tasks") data = extractTasks();

    chrome.runtime.sendMessage({ type: "EXTRACT_RESULT", view, data });
    showStatus("Extraction complete");
  } catch {
    showStatus("Extraction failed", false);
  }
});
