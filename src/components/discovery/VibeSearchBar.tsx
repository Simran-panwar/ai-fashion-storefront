"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import { useQueryState, parseAsString } from "nuqs";

const prompts = [
  "Minimalist brunch in Bengaluru",
  "Black-tie wedding guest",
  "Monsoon coffee run",
];

export function VibeSearchBar() {
  const [query, setQuery] = useQueryState("q", parseAsString.withDefault(""));
  const [draft, setDraft] = useState(query);
  const [interpreted, setInterpreted] = useState<string[]>([]);

  async function submit(nextQuery: string) {
    const value = nextQuery.trim();
    if (!value) return;
    setDraft(value);
    await setQuery(value);

    const response = await fetch("/api/vibe-search", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query: value }),
    });
    if (!response.ok) return;
    const data = await response.json();
    setInterpreted(
      Object.values(data.interpreted as Record<string, string[]>)
        .flat()
        .slice(0, 5),
    );
  }

  return (
    <div className="w-full">
      <form
        className="flex border-b border-stone-900"
        onSubmit={(event) => {
          event.preventDefault();
          void submit(draft);
        }}
      >
        <input
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          placeholder="Describe a vibe, occasion, or place..."
          className="h-14 min-w-0 flex-1 bg-transparent text-xl outline-none placeholder:text-stone-400"
          aria-label="Vibe search"
        />
        <button className="grid size-14 place-items-center" type="submit" aria-label="Search">
          <Search size={20} />
        </button>
      </form>
      {interpreted.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-2">
          {interpreted.map((chip) => (
            <span key={chip} className="rounded-full bg-stone-100 px-3 py-1 text-xs capitalize">{chip}</span>
          ))}
        </div>
      )}
      <div className="mt-4 flex flex-wrap gap-2">
        {prompts.map((prompt) => (
          <button
            key={prompt}
            type="button"
            onClick={() => void submit(prompt)}
            className="rounded-full border border-stone-300 px-3 py-1.5 text-xs hover:border-stone-900"
          >
            {prompt}
          </button>
        ))}
      </div>
    </div>
  );
}
