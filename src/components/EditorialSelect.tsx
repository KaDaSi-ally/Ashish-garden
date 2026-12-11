import { useEffect, useId, useRef, useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';

interface EditorialSelectProps<T extends string> {
  id: string;
  label: string;
  value: T;
  options: readonly T[];
  onChange: (value: T) => void;
  tabular?: boolean;
}

export function EditorialSelect<T extends string>({
  id,
  label,
  value,
  options,
  onChange,
  tabular = false,
}: EditorialSelectProps<T>) {
  const [open, setOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(() =>
    Math.max(0, options.indexOf(value)),
  );
  const containerRef = useRef<HTMLDivElement | null>(null);
  const listboxId = useId();
  const labelId = `${id}-label`;

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event: MouseEvent | TouchEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('touchstart', handlePointerDown);
    document.addEventListener('keydown', handleEscape);

    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('touchstart', handlePointerDown);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [open]);

  const handleToggle = () => {
    setHighlightedIndex(Math.max(0, options.indexOf(value)));
    setOpen((prev) => !prev);
  };

  const handleSelect = (option: T) => {
    onChange(option);
    setOpen(false);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (!open) {
        setHighlightedIndex(Math.max(0, options.indexOf(value)));
        setOpen(true);
      } else {
        setHighlightedIndex((prev) => (prev + 1) % options.length);
      }
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      if (!open) {
        setHighlightedIndex(Math.max(0, options.indexOf(value)));
        setOpen(true);
      } else {
        setHighlightedIndex(
          (prev) => (prev - 1 + options.length) % options.length,
        );
      }
    } else if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      if (open) {
        const picked = options[highlightedIndex];
        if (picked) handleSelect(picked);
      } else {
        setHighlightedIndex(Math.max(0, options.indexOf(value)));
        setOpen(true);
      }
    } else if (event.key === 'Tab') {
      setOpen(false);
    }
  };

  return (
    <div ref={containerRef} className="relative">
      <label
        id={labelId}
        htmlFor={id}
        className="block text-xs font-semibold text-[#2E3832]"
      >
        {label}
      </label>

      <button
        id={id}
        type="button"
        role="combobox"
        aria-labelledby={labelId}
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-controls={listboxId}
        onClick={handleToggle}
        onKeyDown={handleKeyDown}
        className={`mt-1.5 flex min-h-[44px] w-full items-center justify-between gap-3 rounded-md border px-3 py-2 text-left text-sm transition-colors focus:outline-none ${
          tabular ? 'tabular-nums' : ''
        } ${
          open
            ? 'border-[#19382B] bg-[#FFFFFF] text-[#19382B] ring-1 ring-[#19382B]/15'
            : 'border-[#D8D0C1] bg-[#FAF8F3] text-[#19382B] hover:border-[#B88A44] focus:border-[#19382B] focus:bg-[#FFFFFF]'
        }`}
      >
        <span className="truncate font-medium">{value}</span>
        <ChevronDown
          aria-hidden="true"
          className={`h-4 w-4 shrink-0 text-[#976E31] transition-transform duration-150 ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>

      {open && (
        <ul
          id={listboxId}
          role="listbox"
          aria-labelledby={labelId}
          className="animate-panel-fade absolute right-0 left-0 z-30 mt-1.5 max-h-64 overflow-y-auto divide-y divide-[#EFECE2] rounded-lg border border-[#D8D0C1] bg-[#FFFFFF] py-1 shadow-[0_12px_30px_rgba(25,56,43,0.12)]"
        >
          {options.map((option, index) => {
            const isSelected = option === value;
            const isHighlighted = index === highlightedIndex;
            return (
              <li key={option} role="option" aria-selected={isSelected}>
                <button
                  type="button"
                  onMouseEnter={() => setHighlightedIndex(index)}
                  onClick={() => handleSelect(option)}
                  className={`flex min-h-[44px] w-full items-center justify-between gap-3 px-3.5 py-2.5 text-left text-sm transition-colors duration-100 ${
                    tabular ? 'tabular-nums' : ''
                  } ${
                    isSelected
                      ? 'bg-[#19382B] font-semibold text-[#F7F4EC]'
                      : isHighlighted
                        ? 'bg-[#F7F4EC] font-medium text-[#19382B]'
                        : 'bg-[#FFFFFF] font-medium text-[#27312B] hover:bg-[#F7F4EC]'
                  }`}
                >
                  <span className="truncate">{option}</span>
                  {isSelected && (
                    <Check
                      aria-hidden="true"
                      className="h-4 w-4 shrink-0 text-[#D8B472]"
                    />
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
