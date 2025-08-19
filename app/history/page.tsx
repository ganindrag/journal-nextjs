// Journal history page
"use client";
import { useEffect, useState } from "react";

export default function HistoryPage() {
  const [journals, setJournals] = useState<any[]>([]);

  useEffect(() => {
    fetch("/api/journals")
      .then((res) => res.json())
      .then((data) => setJournals(data.data || []));
  }, []);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4 text-center">
        📖 Journal History
      </h1>
      {journals.length === 0 ? (
        <p>No entries yet.</p>
      ) : (
        <div className="flex flex-col gap-4">
          {journals.map((j) => (
            <div key={j.id} className="p-4 rounded border">
              <div dangerouslySetInnerHTML={{ __html: j.story }} />
              <div className="text-xs text-gray-500">
                {new Date(j.createdAt).toLocaleString()}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
