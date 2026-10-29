import { useId, type ReactNode } from "react";
import { parseNumber, readField, toInput } from "@/lib/ev-calc";

export type FieldSpec = { min: number; max: number; step: number };

type NumberFieldProps = {
  label: string;
  unit: string;
  value: string;
  onChange: (value: string) => void;
  spec: FieldSpec;
  hint?: ReactNode;
  /** Kutunun altında kaydırma çubuğu göster */
  slider?: boolean;
};

export function NumberField({ label, unit, value, onChange, spec, hint, slider }: NumberFieldProps) {
  const id = useId();
  const valid = readField(value, spec.min, spec.max) !== null;
  const sliderValue = Math.min(spec.max, Math.max(spec.min, parseNumber(value) ?? spec.min));
  const describedBy = [hint ? `${id}-hint` : null, !valid ? `${id}-error` : null]
    .filter(Boolean)
    .join(" ");

  return (
    <div>
      <label htmlFor={id} className="text-sm font-medium text-foreground">
        {label}
      </label>
      <div
        className={`mt-1.5 flex items-center rounded-md border bg-background focus-within:ring-2 focus-within:ring-ring ${
          valid ? "border-input" : "border-destructive"
        }`}
      >
        <input
          id={id}
          type="text"
          inputMode="decimal"
          autoComplete="off"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={!valid}
          aria-describedby={describedBy || undefined}
          className="min-w-0 flex-1 bg-transparent px-3 py-2.5 text-base font-semibold text-foreground outline-none"
        />
        <span className="shrink-0 pr-3 text-sm text-muted-foreground">{unit}</span>
      </div>
      {slider && (
        <input
          type="range"
          aria-label={`${label} (kaydırarak ayarla)`}
          min={spec.min}
          max={spec.max}
          step={spec.step}
          value={sliderValue}
          onChange={(e) => onChange(toInput(Number(e.target.value)))}
          className="mt-3 w-full accent-ink"
        />
      )}
      {!valid && (
        <p id={`${id}-error`} className="mt-1.5 text-sm text-destructive">
          {toInput(spec.min)} ile {toInput(spec.max)} arasında bir sayı gir.
        </p>
      )}
      {hint && (
        <p id={`${id}-hint`} className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
          {hint}
        </p>
      )}
    </div>
  );
}

type SelectFieldProps<T extends string> = {
  label: string;
  value: T;
  onChange: (value: T) => void;
  options: readonly { value: T; label: string }[];
  hint?: ReactNode;
};

export function SelectField<T extends string>({ label, value, onChange, options, hint }: SelectFieldProps<T>) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="text-sm font-medium text-foreground">
        {label}
      </label>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value as T)}
        aria-describedby={hint ? `${id}-hint` : undefined}
        className="mt-1.5 w-full rounded-md border border-input bg-background px-3 py-2.5 text-base text-foreground outline-none focus:ring-2 focus:ring-ring"
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
      {hint && (
        <p id={`${id}-hint`} className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
          {hint}
        </p>
      )}
    </div>
  );
}
