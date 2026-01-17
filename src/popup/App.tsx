import { useEffect, useState } from "react";
import type { StorageSchema } from "../types/model";
import Tabs from "./components/Tabs";
import DataTable from "./components/DataTable";
import SearchBar from "./components/SearchBar";
import { deleteItem, exportCSV, exportJSON } from "../storage/repository";

export default function App() {
  const [data, setData] = useState<StorageSchema>({
    contacts: [],
    deals: [],
    tasks: [],
    lastSync: 0
  });
  const [tab, setTab] = useState<keyof Omit<StorageSchema, 'lastSync'>>("contacts");
  const [search, setSearch] = useState("");

  const load = async () => {
    const res = await chrome.storage.local.get("activecampaign_data");
    const defaultData: StorageSchema = { contacts: [], deals: [], tasks: [], lastSync: 0 };
    setData((res.activecampaign_data as StorageSchema) || defaultData);
  };

  useEffect(() => {
    load();
    chrome.storage.onChanged.addListener(load);
  }, []);

  const items =
    data[tab]?.filter((i: any) =>
      JSON.stringify(i).toLowerCase().includes(search.toLowerCase())
    ) || [];

  const extract = () => {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      const activeTab = tabs[0];
      if (activeTab?.id) {
        chrome.tabs.sendMessage(activeTab.id, { type: "EXTRACT_NOW" });
      }
    });
  };

  return (
    <div className="w-[600px] h-[500px] flex flex-col">
      <div className="p-3 border-b">
        <button
          onClick={extract}
          className="bg-blue-600 text-white px-3 py-2 rounded mb-2 w-full font-medium hover:bg-blue-700"
        >
          Extract Now
        </button>

        <p className="text-xs mb-2 text-gray-600">
          Last Sync: {data.lastSync ? new Date(data.lastSync).toLocaleString() : "—"}
        </p>

        <Tabs active={tab} onChange={setTab} />
        <SearchBar value={search} onChange={setSearch} />

        <div className="flex gap-2 mb-2">
          <button
            onClick={() => exportJSON(items, tab)}
            className="text-xs underline text-blue-600 hover:text-blue-800"
          >
            Export JSON
          </button>
          <button
            onClick={() => exportCSV(items, tab)}
            className="text-xs underline text-blue-600 hover:text-blue-800"
          >
            Export CSV
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-auto p-3">
        <DataTable
          items={items}
          onDelete={(id: string) => deleteItem(tab, id)}
        />
      </div>
    </div>
  );
}