"use client";

import { parseAsInteger, parseAsString, useQueryStates } from "nuqs";

const categories = ["", "tops", "bottoms", "dresses", "outerwear", "footwear", "accessories"];

export function FilterBar() {
  const [filters, setFilters] = useQueryStates({
    cat: parseAsString.withDefault(""),
    max: parseAsInteger,
  });

  return (
    <div className="flex flex-wrap items-center gap-3 border-y border-stone-200 py-4">
      <label className="text-xs uppercase tracking-[0.16em] text-stone-500">
        Category
        <select
          value={filters.cat}
          onChange={(event) => void setFilters({ cat: event.target.value || null })}
          className="ml-2 border-0 bg-transparent text-sm text-stone-900 outline-none"
        >
          {categories.map((category) => (
            <option value={category} key={category || "all"}>{category || "All"}</option>
          ))}
        </select>
      </label>
      <label className="text-xs uppercase tracking-[0.16em] text-stone-500">
        Max price
        <input
          type="number"
          value={filters.max ?? ""}
          onChange={(event) => void setFilters({ max: event.target.value ? Number(event.target.value) : null })}
          placeholder="No limit"
          className="ml-2 w-28 border-0 bg-transparent text-sm text-stone-900 outline-none"
        />
      </label>
    </div>
  );
}
