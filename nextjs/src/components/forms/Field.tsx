import type { InputHTMLAttributes, ReactNode } from "react";

interface FieldShellProps {
  id: string;
  label: ReactNode;
  error?: string;
  hint?: ReactNode;
  children: ReactNode;
}

/** Props that tie a control to its error or hint. */
export function describe(id: string, error?: string, hint?: ReactNode) {
  return {
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? `${id}-msg` : hint ? `${id}-hint` : undefined,
  } as const;
}

/** Label, control, hint and error message. */
export function FieldShell({ id, label, error, hint, children }: FieldShellProps) {
  return (
    <div className="field" data-invalid={error ? "" : undefined}>
      <label htmlFor={id}>{label}</label>
      {children}
      {hint && (
        <span className="hint" id={`${id}-hint`}>
          {hint}
        </span>
      )}
      {error && (
        <span className="msg" id={`${id}-msg`}>
          {error}
        </span>
      )}
    </div>
  );
}

interface FieldProps extends InputHTMLAttributes<HTMLInputElement> {
  id: string;
  label: string;
  error?: string;
  hint?: ReactNode;
}

export function Field({ id, label, error, hint, required, type = "text", ...input }: FieldProps) {
  return (
    <FieldShell id={id} label={required ? `${label} *` : label} error={error} hint={hint}>
      <input id={id} type={type} required={required} {...describe(id, error, hint)} {...input} />
    </FieldShell>
  );
}
