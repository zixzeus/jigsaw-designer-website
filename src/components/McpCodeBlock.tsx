"use client";

import {useEffect, useId, useRef, useState} from "react";

let lastCopiedAnnouncement = "";

export default function McpCodeBlock({
  label,
  code,
  copyLabel,
  copiedLabel,
  failedLabel,
}: {
  label: string;
  code: string;
  copyLabel: string;
  copiedLabel: string;
  failedLabel: string;
}) {
  const codeId = `${useId()}-mcp-snippet`;
  const btnRef = useRef<HTMLButtonElement | null>(null);
  const tipRef = useRef<HTMLSpanElement | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");

  function announce(ok: boolean) {
    if (timerRef.current) clearTimeout(timerRef.current);
    setState(ok ? "copied" : "failed");
    if (tipRef.current) {
      let msg = ok ? copiedLabel : failedLabel;
      if (msg === lastCopiedAnnouncement) msg += "\u00A0";
      lastCopiedAnnouncement = msg;
      tipRef.current.textContent = "";
      requestAnimationFrame(() => {
        if (tipRef.current) tipRef.current.textContent = msg;
      });
    }
    timerRef.current = setTimeout(() => {
      setState("idle");
      if (tipRef.current) tipRef.current.textContent = "";
    }, 2000);
  }

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  useEffect(() => {
    if (typeof window === "undefined" || !("CommandEvent" in window)) return;
    const onCommand = async (event: Event) => {
      const cmdEvent = event as Event & {command?: string; source?: Element | null};
      if (cmdEvent.command !== "--copy" || cmdEvent.source !== btnRef.current) return;
      const target =
        event.target instanceof HTMLElement ? event.target : document.getElementById(codeId);
      const text = target?.textContent?.trim() || code.trim();
      if (!text) return;
      try {
        await navigator.clipboard.writeText(text);
        announce(true);
      } catch {
        announce(false);
      }
    };
    document.addEventListener("command", onCommand, true);
    return () => document.removeEventListener("command", onCommand, true);
  });

  return (
    <div className="mt-4 overflow-hidden rounded-2xl border border-border bg-background-secondary/60">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/80 bg-background/70 px-4 py-2.5">
        <span className="font-mono text-xs font-medium text-muted-foreground">{label}</span>
        <span className="jd-copy-wrap shrink-0">
          <button
            ref={btnRef}
            type="button"
            className="jd-copy-btn inline-flex min-h-7 min-w-7 items-center gap-2 rounded-lg border border-border bg-background px-3 py-1 text-xs font-semibold transition-colors hover:border-primary"
            data-copied={state === "copied" ? "" : undefined}
            data-failed={state === "failed" ? "" : undefined}
            {...({command: "--copy", commandfor: codeId} as Record<string, string>)}
            onClick={async () => {
              if (typeof window !== "undefined" && "CommandEvent" in window) return;
              const el = document.getElementById(codeId);
              const text = el?.textContent?.trim() || code.trim();
              if (!text) return;
              try {
                await navigator.clipboard.writeText(text);
                announce(true);
              } catch {
                announce(false);
              }
            }}
          >
            <span aria-hidden="true">{state === "copied" ? "✓" : "⎘"}</span>
            <span>{copyLabel}</span>
          </button>
          <span ref={tipRef} className="jd-copy-tip" role="status" />
        </span>
      </div>
      <pre
        tabIndex={0}
        className="overflow-x-auto p-4 font-mono text-xs leading-6 text-foreground"
      >
        <code id={codeId}>{code}</code>
      </pre>
    </div>
  );
}
