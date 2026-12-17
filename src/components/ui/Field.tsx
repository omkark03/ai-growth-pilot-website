import type { ComponentProps } from "react";

const control =
  "w-full rounded-sm border bg-surface px-4 text-[16px] text-ink placeholder:text-ink-3 transition-colors duration-150 focus:outline-none focus:ring-4 focus:ring-tint disabled:cursor-not-allowed disabled:bg-bg-alt disabled:text-ink-3";

type Common = { label: string; hint?: string; error?: string; id: string };

function Wrap({ label, hint, error, id, children }: Common & { children: React.ReactNode }) {
  return (
    <div className="grid content-start gap-1.5">
      <label htmlFor={id} className="text-small font-medium text-ink">
        {label}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} role="alert" className="text-tiny font-medium text-danger">
          {error}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="text-tiny text-ink-3">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

const border = (error?: string) => (error ? "border-danger focus:border-danger" : "border-line hover:border-ink-3 focus:border-brand");
const described = (id: string, error?: string, hint?: string) =>
  error ? `${id}-error` : hint ? `${id}-hint` : undefined;

export function Input({ label, hint, error, id, className = "", ...props }: Common & ComponentProps<"input">) {
  return (
    <Wrap {...{ label, hint, error, id }}>
      <input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={described(id, error, hint)}
        className={`${control} h-12 ${border(error)} ${className}`}
        {...props}
      />
    </Wrap>
  );
}

export function Textarea({ label, hint, error, id, className = "", ...props }: Common & ComponentProps<"textarea">) {
  return (
    <Wrap {...{ label, hint, error, id }}>
      <textarea
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={described(id, error, hint)}
        className={`${control} min-h-28 py-3 ${border(error)} ${className}`}
        {...props}
      />
    </Wrap>
  );
}

export function Select({
  label,
  hint,
  error,
  id,
  options,
  placeholder,
  className = "",
  ...props
}: Common & ComponentProps<"select"> & { options: string[]; placeholder?: string }) {
  return (
    <Wrap {...{ label, hint, error, id }}>
      <div className="relative">
        <select
          id={id}
          aria-invalid={error ? true : undefined}
          aria-describedby={described(id, error, hint)}
          className={`${control} h-12 appearance-none pr-10 ${border(error)} ${className}`}
          {...props}
        >
          {placeholder && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}
          {options.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
        <svg viewBox="0 0 16 16" className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-ink-2" aria-hidden>
          <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    </Wrap>
  );
}
