"use client";

import {useEffect, useId, useRef, useState} from "react";

let lastAnnouncement = "";

export default function TemplateShareBox({
  heading,
  intro,
  buttonLabel,
  copiedLabel,
  failedLabel,
  pageUrl,
}: {
  heading: string;
  intro: string;
  buttonLabel: string;
  copiedLabel: string;
  failedLabel: string;
  pageUrl: string;
}) {
  const codeId = `${useId()}-share-snippet`;
  const btnRef = useRef<HTMLButtonElement | null>(null);
  const tipRef = useRef<HTMLSpanElement | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");

  function announce(ok: boolean) {
    if (timerRef.current) clearTimeout(timerRef.current);
    setState(ok ? "copied" : "failed");
    if (tipRef.current) {
      let msg = ok ? copiedLabel : failedLabel;
      if (msg === lastAnnouncement) msg += "\u00A0";
      lastAnnouncement = msg;
      tipRef.current.textContent = msg;
    }
    timerRef.current = setTimeout(() => {
      setState("idle");
      if (tipRef.current) tipRef.current.textContent = "";
    }, 2200);
  }

  useEffect(() => {
    if (typeof window === "undefined" || !("CommandEvent" in window)) return;
    const onCommand = async (event: Event) => {
      const cmdEvent = event as Event & {command?: string; source?: Element | null};
      if (cmdEvent.command !== "--copy" || cmdEvent.source !== btnRef.current) return;
      const target = event.target instanceof HTMLElement ? event.target : document.getElementById(codeId);
      const text = target?.innerText.trim() ?? "";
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

  const snippet = `Single-cut jigsaw puzzle SVG template & 2x2 kerf test card from [JigsawDesigner Free SVG Templates](${pageUrl})`;

  return (
    <aside className="mt-10 rounded-2xl border border-border bg-background-secondary/70 p-6 md:p-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h3 className="text-lg font-semibold">{heading}</h3>
          <p className="mt-2 text-sm leading-6 text-gray-600 dark:text-gray-300">{intro}</p>
        </div>
        <span className="jd-copy-wrap shrink-0">
          <button
            ref={btnRef}
            type="button"
            className="jd-copy-btn inline-flex items-center gap-2 rounded-xl border border-border bg-background px-4 py-2.5 text-sm font-semibold transition-colors hover:border-primary"
            data-copied={state === "copied" ? "" : undefined}
            data-failed={state === "failed" ? "" : undefined}
            {...({command: "--copy", commandfor: codeId} as Record<string, string>)}
            onClick={async () => {
              if (typeof window !== "undefined" && "CommandEvent" in window) return;
              const el = document.getElementById(codeId);
              const text = el?.innerText.trim() ?? "";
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
            <span>{buttonLabel}</span>
          </button>
          <span ref={tipRef} className="jd-copy-tip" role="status" />
        </span>
      </div>
      <pre tabIndex={0} className="mt-4 overflow-x-auto rounded-xl border border-border bg-background p-4 text-xs leading-6">
        <code id={codeId}>{snippet}</code>
      </pre>
    </aside>
  );
}
