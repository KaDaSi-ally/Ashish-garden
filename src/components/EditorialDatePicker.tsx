import { RefObject, useEffect, useMemo, useRef, useState } from 'react';
import { Calendar, ChevronLeft, ChevronRight } from 'lucide-react';

interface EditorialDatePickerProps {
  id: string;
  label: string;
  value: string;
  minDate: string;
  onChange: (isoDate: string) => void;
  triggerRef?: RefObject<HTMLButtonElement | null>;
}

const WEEKDAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'] as const;

function parseIso(iso: string): Date | null {
  if (!iso) return null;
  const parts = iso.split('-').map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) return null;
  return new Date(parts[0], parts[1] - 1, parts[2]);
}

function toIso(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function formatTriggerDate(iso: string): string {
  const parsed = parseIso(iso);
  if (!parsed) return 'Select event date';
  return parsed.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function EditorialDatePicker({
  id,
  label,
  value,
  minDate,
  onChange,
  triggerRef,
}: EditorialDatePickerProps) {
  const minParsed = useMemo(() => parseIso(minDate) ?? new Date(), [minDate]);
  const selectedParsed = useMemo(() => parseIso(value), [value]);

  const [open, setOpen] = useState(false);
  const [viewMonth, setViewMonth] = useState<{ year: number; month: number }>(
    () => {
      const anchor = selectedParsed ?? minParsed;
      return { year: anchor.getFullYear(), month: anchor.getMonth() };
    },
  );

  const containerRef = useRef<HTMLDivElement | null>(null);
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

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('touchstart', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('touchstart', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  const handleToggle = () => {
    if (!open) {
      const anchor = selectedParsed ?? minParsed;
      setViewMonth({ year: anchor.getFullYear(), month: anchor.getMonth() });
    }
    setOpen((prev) => !prev);
  };

  const canGoPrev =
    viewMonth.year > minParsed.getFullYear() ||
    (viewMonth.year === minParsed.getFullYear() &&
      viewMonth.month > minParsed.getMonth());

  const handlePrevMonth = () => {
    if (!canGoPrev) return;
    setViewMonth((prev) =>
      prev.month === 0
        ? { year: prev.year - 1, month: 11 }
        : { year: prev.year, month: prev.month - 1 },
    );
  };

  const handleNextMonth = () => {
    setViewMonth((prev) =>
      prev.month === 11
        ? { year: prev.year + 1, month: 0 }
        : { year: prev.year, month: prev.month + 1 },
    );
  };

  const monthTitle = useMemo(() => {
    return new Date(viewMonth.year, viewMonth.month, 1).toLocaleDateString(
      'en-IN',
      { month: 'long', year: 'numeric' },
    );
  }, [viewMonth.year, viewMonth.month]);

  const calendarDays = useMemo(() => {
    const firstDayOfMonth = new Date(viewMonth.year, viewMonth.month, 1);
    const startWeekday = firstDayOfMonth.getDay();
    const daysInMonth = new Date(
      viewMonth.year,
      viewMonth.month + 1,
      0,
    ).getDate();

    const cells: Array<{
      iso: string;
      day: number;
      isDisabled: boolean;
      isToday: boolean;
      isSelected: boolean;
    } | null> = [];

    for (let i = 0; i < startWeekday; i += 1) {
      cells.push(null);
    }

    const minStart = new Date(
      minParsed.getFullYear(),
      minParsed.getMonth(),
      minParsed.getDate(),
    ).getTime();

    for (let day = 1; day <= daysInMonth; day += 1) {
      const cellDate = new Date(viewMonth.year, viewMonth.month, day);
      const iso = toIso(cellDate);
      cells.push({
        iso,
        day,
        isDisabled: cellDate.getTime() < minStart,
        isToday: iso === minDate,
        isSelected: iso === value,
      });
    }

    return cells;
  }, [viewMonth.year, viewMonth.month, minParsed, minDate, value]);

  const handlePickDate = (iso: string) => {
    onChange(iso);
    setOpen(false);
  };

  const handleClear = () => {
    onChange('');
    setOpen(false);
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
        ref={triggerRef}
        id={id}
        type="button"
        aria-labelledby={labelId}
        aria-expanded={open}
        aria-haspopup="dialog"
        onClick={handleToggle}
        className={`tabular-nums mt-1.5 flex min-h-[44px] w-full items-center justify-between gap-2.5 rounded-md border px-3 py-2 text-left text-sm transition-colors focus:outline-none ${
          open
            ? 'border-[#19382B] bg-[#FFFFFF] text-[#19382B] ring-1 ring-[#19382B]/15'
            : 'border-[#D8D0C1] bg-[#FAF8F3] text-[#19382B] hover:border-[#B88A44] focus:border-[#19382B] focus:bg-[#FFFFFF]'
        }`}
      >
        <span
          className={`truncate ${
            value ? 'font-medium text-[#19382B]' : 'text-[#6A736C]'
          }`}
        >
          {formatTriggerDate(value)}
        </span>
        <Calendar
          aria-hidden="true"
          className="h-4 w-4 shrink-0 text-[#976E31]"
        />
      </button>

      {open && (
        <div
          role="dialog"
          aria-label="Choose event date"
          data-testid="editorial-calendar"
          className="animate-panel-fade absolute left-0 z-30 mt-1.5 w-[min(312px,calc(100vw-3rem))] rounded-lg border border-[#D8D0C1] bg-[#FFFFFF] p-3.5 shadow-[0_14px_34px_rgba(25,56,43,0.14)] sm:w-[312px]"
        >
          {/* Month navigation header */}
          <div className="flex items-center justify-between border-b border-[#EFECE2] pb-2.5">
            <button
              type="button"
              onClick={handlePrevMonth}
              disabled={!canGoPrev}
              aria-label="Previous month"
              className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#E3DCCE] text-[#19382B] transition-colors hover:bg-[#F7F4EC] disabled:cursor-not-allowed disabled:opacity-35"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <span className="font-serif text-base font-medium text-[#19382B]">
              {monthTitle}
            </span>

            <button
              type="button"
              onClick={handleNextMonth}
              aria-label="Next month"
              className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#E3DCCE] text-[#19382B] transition-colors hover:bg-[#F7F4EC]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          {/* Weekday row */}
          <div className="mt-2.5 grid grid-cols-7 text-center">
            {WEEKDAYS.map((dayName) => (
              <span
                key={dayName}
                className="py-1 text-[11px] font-semibold tracking-[0.06em] uppercase text-[#667069]"
              >
                {dayName}
              </span>
            ))}
          </div>

          {/* Days grid */}
          <div className="mt-1 grid grid-cols-7 gap-1">
            {calendarDays.map((cell, idx) => {
              if (!cell) {
                return <span key={`empty-${idx}`} aria-hidden="true" />;
              }

              return (
                <button
                  key={cell.iso}
                  type="button"
                  disabled={cell.isDisabled}
                  aria-pressed={cell.isSelected}
                  aria-label={formatTriggerDate(cell.iso)}
                  onClick={() => handlePickDate(cell.iso)}
                  className={`tabular-nums flex h-9 w-full items-center justify-center rounded-md text-xs font-medium transition-colors duration-100 ${
                    cell.isDisabled
                      ? 'cursor-not-allowed text-[#C7BEB0]'
                      : cell.isSelected
                        ? 'bg-[#19382B] font-semibold text-[#F7F4EC]'
                        : cell.isToday
                          ? 'border border-[#B88A44] bg-[#FAF6EC] font-semibold text-[#19382B] hover:bg-[#EFE8D6]'
                          : 'text-[#222B26] hover:bg-[#F7F4EC] hover:text-[#19382B]'
                  }`}
                >
                  {cell.day}
                </button>
              );
            })}
          </div>

          {/* Footer actions */}
          <div className="mt-3 flex items-center justify-between border-t border-[#EFECE2] pt-2.5 text-xs">
            <button
              type="button"
              onClick={() => handlePickDate(minDate)}
              className="font-semibold text-[#19382B] transition-colors hover:text-[#976E31]"
            >
              Today
            </button>
            {value && (
              <button
                type="button"
                onClick={handleClear}
                className="font-medium text-[#667069] transition-colors hover:text-[#19382B]"
              >
                Clear date
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
