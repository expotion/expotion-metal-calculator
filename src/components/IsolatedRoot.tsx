"use client";

import { useCallback, useState, type CSSProperties, type ReactNode } from "react";
import { createPortal } from "react-dom";

interface IsolatedRootProps {
  children: ReactNode;
  styles?: string;
  /** Keys are exposed to descendants as --emc-<key>. */
  cssVars?: Record<string, string>;
  fallback?: ReactNode;
}

export function IsolatedRoot({ children, styles, cssVars, fallback }: IsolatedRootProps) {
  const [root, setRoot] = useState<ShadowRoot | null>(null);
  const attach = useCallback((host: HTMLDivElement | null) => {
    if (host) setRoot(host.shadowRoot ?? host.attachShadow({ mode: "open" }));
  }, []);

  const variables = Object.fromEntries(
    Object.entries(cssVars ?? {}).map(([key, value]) => [`--emc-${key}`, value]),
  );

  return (
    <div ref={attach} style={{ display: "contents", ...variables } as CSSProperties}>
      {root
        ? createPortal(
            <>
              {styles && <style>{styles}</style>}
              {children}
            </>,
            root,
          )
        : fallback}
    </div>
  );
}
