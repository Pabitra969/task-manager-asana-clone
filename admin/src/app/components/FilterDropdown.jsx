"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown, Check } from "lucide-react";

const FilterDropdown = ({
  label,
  options,
  value,
  onChange,
  renderLabel,
  allLabel = "All",
}) => {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () =>
      document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const selected = options.find((o) => o.value === value);

  return (
    <div ref={ref} className="relative w-48">
      {/* Button */}
      <button
        onClick={() => setOpen((p) => !p)}
        className="
          w-full flex items-center justify-between
          bg-black/40 border border-[#565656]
          rounded-lg px-3 py-2
          text-sm text-white
          hover:border-[#ADB0B8]
        "
      >
        <span>
          {value === "all"
            ? allLabel
            : renderLabel
            ? renderLabel(selected)
            : selected?.label}
        </span>

        <ChevronDown
          size={14}
          className={`transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>

      {/* Dropdown */}
      {open && (
        <div
          className="
            absolute z-30 mt-2 w-full
            bg-[#1c1c1c]
            border border-[#565656]
            rounded-lg shadow-xl
            max-h-56 overflow-y-auto
          "
        >
          {/* All option */}
          <div
            onClick={() => {
              onChange("all");
              setOpen(false);
            }}
            className="
              px-3 py-2 flex justify-between items-center
              cursor-pointer hover:bg-black/40
            "
          >
            <span className="text-[#ADB0B8]">{allLabel}</span>
            {value === "all" && <Check size={14} />}
          </div>

          {options.map((opt) => {
            const selected = value === opt.value;

            return (
              <div
                key={opt.value}
                onClick={() => {
                  onChange(opt.value);
                  setOpen(false);
                }}
                className={`
                  px-3 py-2 flex justify-between items-center
                  cursor-pointer
                  ${selected ? "bg-black/50" : "hover:bg-black/40"}
                `}
              >
                <span>
                  {renderLabel ? renderLabel(opt) : opt.label}
                </span>
                {selected && <Check size={14} />}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default FilterDropdown;
