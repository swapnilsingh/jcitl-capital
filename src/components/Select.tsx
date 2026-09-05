"use client";

import { useEffect, useRef, useState } from "react";

type SelectProps = {
  name: string;
  options: string[];
  placeholder?: string;
  id?: string;
  onChange?: (value: string) => void;
  invalid?: boolean;
};

export function Select({
  name,
  options,
  placeholder = "Select",
  id,
  onChange,
  invalid = false,
}: SelectProps) {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState("");
  const ref = useRef<HTMLDivElement>(null);

  // Close the dropdown on an outside tap or Escape. `pointerdown` (not
  // `mousedown`) so it fires reliably on iOS Safari touches.
  useEffect(() => {
    function onDown(e: PointerEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <div ref={ref} className="relative">
      {/* Carries the chosen value into the surrounding form on submit. */}
      <input type="hidden" name={name} value={value} />

      <button
        type="button"
        id={id}
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="listbox"
        aria-expanded={open}
        className={`flex w-full items-center justify-between rounded-lg border bg-bg-elev px-4 py-3 text-left text-sm focus:border-accent focus:outline-none ${
          invalid ? "border-red" : "border-line"
        }`}
      >
        <span className={value ? "text-fg" : "text-fg-faint"}>
          {value || placeholder}
        </span>
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          className={`h-4 w-4 text-fg-muted transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
        >
          <path
            d="m6 9 6 6 6-6"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      <ul
        role="listbox"
        className={`absolute z-20 mt-2 w-full origin-top overflow-hidden rounded-lg border border-line-strong bg-bg-elev p-1 shadow-[0_16px_50px_rgba(0,0,0,0.55)] transition duration-150 ${
          open
            ? "pointer-events-auto scale-100 opacity-100"
            : "pointer-events-none scale-95 opacity-0"
        }`}
      >
        {options.map((option) => {
          const selected = option === value;
          return (
            <li key={option} role="option" aria-selected={selected}>
              <button
                type="button"
                onClick={() => {
                  setValue(option);
                  setOpen(false);
                  onChange?.(option);
                }}
                className={`flex w-full items-center justify-between rounded-md px-3 py-2.5 text-left text-sm hover:bg-white/5 ${
                  selected ? "text-accent" : "text-fg-muted"
                }`}
              >
                {option}
                {selected && (
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    className="h-4 w-4"
                  >
                    <path
                      d="m5 13 4 4L19 7"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                )}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
