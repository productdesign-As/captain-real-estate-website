"use client";

import { useState } from "react";
import { describe, FieldShell } from "./Field";

export function PasswordField({ id, error }: { id: string; error?: string }) {
  const [shown, setShown] = useState(false);
  return (
    <FieldShell id={id} label="Password" error={error}>
      <div className="pw">
        <input
          id={id}
          name="password"
          type={shown ? "text" : "password"}
          autoComplete="current-password"
          required
          {...describe(id, error)}
        />
        <button type="button" aria-controls={id} aria-pressed={shown} onClick={() => setShown(!shown)}>
          {shown ? "Hide" : "Show"}
        </button>
      </div>
    </FieldShell>
  );
}
