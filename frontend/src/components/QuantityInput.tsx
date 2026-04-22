import { Minus, Plus } from "lucide-react";

interface QuantityInputProps {
  value: number;
  min?: number;
  max?: number;
  onChange: (value: number) => void;
  size?: "sm" | "md";
}

export function QuantityInput({
  value,
  min = 1,
  max = 99,
  onChange,
  size = "md",
}: QuantityInputProps) {
  const isSmall = size === "sm";

  return (
    <div className="flex items-center border border-border rounded-xl overflow-hidden">
      <button
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={value <= min}
        className={`flex items-center justify-center text-foreground hover:bg-muted transition-colors disabled:opacity-40 disabled:cursor-not-allowed ${
          isSmall ? "h-7 w-7" : "px-4 py-3"
        }`}
        aria-label="Decrease quantity"
      >
        <Minus className={isSmall ? "h-3 w-3" : "h-4 w-4"} />
      </button>
      <span
        className={`text-foreground border-x border-border text-center font-medium select-none ${
          isSmall ? "text-sm w-8 py-1" : "text-sm px-4 py-3 min-w-[48px]"
        }`}
      >
        {value}
      </span>
      <button
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={value >= max}
        className={`flex items-center justify-center text-foreground hover:bg-muted transition-colors disabled:opacity-40 disabled:cursor-not-allowed ${
          isSmall ? "h-7 w-7" : "px-4 py-3"
        }`}
        aria-label="Increase quantity"
      >
        <Plus className={isSmall ? "h-3 w-3" : "h-4 w-4"} />
      </button>
    </div>
  );
}
