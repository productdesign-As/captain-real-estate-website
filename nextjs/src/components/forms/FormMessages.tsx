/** Error summary above a form. */
export function FormSummary({ children, id }: { children: string; id?: string }) {
  return (
    <div className="form-summary" id={id} role="alert" hidden={!children}>
      {children}
    </div>
  );
}

/** Confirmation under a form. */
export function FormDone({ children }: { children: string }) {
  return (
    <div className="form-done" role="status" hidden={!children}>
      {children}
    </div>
  );
}
