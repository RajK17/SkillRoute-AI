import { useId, useState } from "react";

// Search input with a suggestion list. Arrow keys move, Enter picks, Escape closes.
export default function SearchBox({ value, onChange, results, onSelect, placeholder, label }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const listId = useId();
  const showList = open && value.trim() !== "";
  const activeResult = showList ? results[active] : undefined;

  function handleChange(e) {
    onChange(e.target.value);
    setActive(0);
    setOpen(true);
  }

  function handleKeyDown(e) {
    if (e.key === "Escape") {
      if (showList) setOpen(false);
      else onChange("");
      return;
    }
    if (!showList || results.length === 0) return;
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      const step = e.key === "ArrowDown" ? 1 : -1;
      setActive((a) => (a + step + results.length) % results.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      onSelect(activeResult);
    }
  }

  return (
    <div className="relative">
      <input
        role="combobox"
        aria-label={label}
        aria-expanded={showList}
        aria-controls={listId}
        aria-autocomplete="list"
        aria-activedescendant={activeResult ? `${listId}-${activeResult.id}` : undefined}
        autoComplete="off"
        className="w-full rounded-md border border-gray-300 px-3 py-2 pr-9 text-sm focus:border-black focus:outline-none"
        placeholder={placeholder}
        value={value}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
      />
      {value && (
        <button
          type="button"
          aria-label="Clear search"
          onClick={() => onChange("")}
          className="absolute right-2 top-1/2 -translate-y-1/2 px-1 text-gray-400 hover:text-black"
        >
          ×
        </button>
      )}
      {showList && (
        <ul
          id={listId}
          role="listbox"
          className="absolute z-10 mt-1 w-full overflow-hidden rounded-md border border-gray-200 bg-white shadow-lg"
        >
          {results.map((r, i) => (
            <li
              key={r.id}
              id={`${listId}-${r.id}`}
              role="option"
              aria-selected={i === active}
              // mousedown would blur the input and close the list before the click
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => onSelect(r)}
              onMouseEnter={() => setActive(i)}
              className={`cursor-pointer px-3 py-2 text-sm ${i === active ? "bg-gray-100" : ""}`}
            >
              <span className="font-medium">{r.label}</span>
              <span className="block truncate text-xs text-gray-500">{r.keywords.slice(0, 4).join(", ")}</span>
            </li>
          ))}
          {results.length === 0 && (
            <li className="px-3 py-2 text-sm text-gray-500">No paths match "{value.trim()}"</li>
          )}
        </ul>
      )}
    </div>
  );
}
