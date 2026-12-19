"use client";

export function QuantityStepper({
  value,
  onChange,
  min = 1,
  max = 99,
  disabled = false,
  label = "Quantity",
}: {
  value: number;
  onChange: (n: number) => void;
  min?: number;
  max?: number;
  disabled?: boolean;
  label?: string;
}) {
  return (
    <div
      role="group"
      aria-label={label}
      className={`flex h-[54px] w-[136px] shrink-0 items-center justify-between border border-line bg-white px-2 ${
        disabled ? "opacity-40" : ""
      }`}
    >
      <button
        type="button"
        disabled={disabled || value <= min}
        onClick={() => onChange(value - 1)}
        className="flex size-9 items-center justify-center text-[16px] disabled:opacity-30"
        aria-label="Decrease quantity"
      >
        −
      </button>
      <span className="type-label tabular-nums" aria-live="polite">
        {value}
      </span>
      <button
        type="button"
        disabled={disabled || value >= max}
        onClick={() => onChange(value + 1)}
        className="flex size-9 items-center justify-center text-[16px] disabled:opacity-30"
        aria-label="Increase quantity"
      >
        +
      </button>
    </div>
  );
}
