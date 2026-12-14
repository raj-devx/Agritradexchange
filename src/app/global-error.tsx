"use client";

import { useEffect } from "react";
import * as Sentry from "@sentry/nextjs";

/** Last-resort error screen; also reports the error to Sentry when monitoring is enabled. */
export default function GlobalError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    if (process.env.NEXT_PUBLIC_SENTRY_DSN) Sentry.captureException(error);
  }, [error]);
  return (
    <html lang="en">
      <body style={{ fontFamily: "system-ui, sans-serif", display: "grid", placeItems: "center", minHeight: "100vh", margin: 0, background: "#f3f8f3", color: "#14301c" }}>
        <div style={{ textAlign: "center", padding: 24, maxWidth: 420 }}>
          <h1 style={{ fontSize: 26, margin: 0 }}>Something went wrong</h1>
          <p style={{ opacity: 0.75 }}>We have been notified and are looking into it. Please try again.</p>
          <button onClick={() => reset()} style={{ background: "#14732b", color: "#fff", border: 0, borderRadius: 10, padding: "12px 22px", fontWeight: 700, cursor: "pointer" }}>
            Try again
          </button>
        </div>
      </body>
    </html>
  );
}
