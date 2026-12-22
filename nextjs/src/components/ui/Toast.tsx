"use client";

import { createContext, use, useCallback, useEffect, useRef, useState, type ReactNode } from "react";

type Say = (message: string, duration?: number) => void;

const ToastContext = createContext<Say>(() => {});

/** Returns a function that shows a short message at the bottom of the screen. */
export const useToast = () => use(ToastContext);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [message, setMessage] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const say = useCallback<Say>((text, duration = 3200) => {
    clearTimeout(timer.current);
    setMessage(text);
    timer.current = setTimeout(() => setMessage(""), duration);
  }, []);

  useEffect(() => () => clearTimeout(timer.current), []);

  return (
    <ToastContext value={say}>
      {children}
      <div className="toast" role="status" hidden={!message}>
        {message}
      </div>
    </ToastContext>
  );
}
