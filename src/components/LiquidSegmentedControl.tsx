import { motion } from 'motion/react';

export interface SegmentedOption<T extends string> {
  id: T;
  label: string;
}

interface LiquidSegmentedControlProps<T extends string> {
  options: readonly SegmentedOption<T>[];
  value: T;
  onChange: (value: T) => void;
  layoutId: string;
  ariaLabel: string;
  mode?: 'tabs' | 'filters';
  surface?: 'stone' | 'white';
  idPrefix?: string;
  controlsPrefix?: string;
}

const LIQUID_SPRING = {
  type: 'spring' as const,
  stiffness: 320,
  damping: 26,
  mass: 0.85,
};

export function LiquidSegmentedControl<T extends string>({
  options,
  value,
  onChange,
  layoutId,
  ariaLabel,
  mode = 'filters',
  surface = 'stone',
  idPrefix,
  controlsPrefix,
}: LiquidSegmentedControlProps<T>) {
  const isTabs = mode === 'tabs';
  const trackClasses =
    surface === 'white'
      ? 'border-[#DCD4C4] bg-[#FFFFFF]'
      : 'border-[#E3DCCE] bg-[#EFECE2]';

  return (
    <div
      role={isTabs ? 'tablist' : 'group'}
      aria-label={ariaLabel}
      className={`relative inline-flex flex-wrap gap-1 rounded-xl border p-1.5 ${trackClasses}`}
    >
      {options.map((option) => {
        const isActive = option.id === value;

        return (
          <button
            key={option.id}
            type="button"
            id={idPrefix ? `${idPrefix}-${option.id}` : undefined}
            role={isTabs ? 'tab' : undefined}
            aria-selected={isTabs ? isActive : undefined}
            aria-controls={
              isTabs && controlsPrefix
                ? `${controlsPrefix}-${option.id}`
                : undefined
            }
            aria-pressed={!isTabs ? isActive : undefined}
            onClick={() => onChange(option.id)}
            className={`relative z-10 min-h-[40px] shrink-0 cursor-pointer whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B88A44] sm:px-4 sm:text-sm ${
              isActive
                ? 'text-[#F7F4EC]'
                : 'text-[#3A453E] hover:text-[#19382B]'
            }`}
          >
            {isActive && (
              <motion.span
                layoutId={layoutId}
                transition={LIQUID_SPRING}
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -z-10 rounded-lg bg-gradient-to-b from-[#214737] via-[#19382B] to-[#142E23] shadow-[inset_0_1px_0_rgba(247,244,236,0.22),0_4px_14px_rgba(25,56,43,0.24)] ring-1 ring-[#B88A44]/25"
              />
            )}
            <span className="relative z-10">{option.label}</span>
          </button>
        );
      })}
    </div>
  );
}
