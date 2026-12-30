"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

/**
 * Bottom hint bar showing what the keyboard can do on this page (desktop only).
 * Plain text keycaps, deliberately not the console's button symbols.
 */
export default function PromptBar() {
  const router = useRouter();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      const t = e.target as HTMLElement | null;
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable)) return;
      router.back();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [router]);

  return (
    <div className="prompt-bar" role="note" aria-label="Keyboard hints">
      <div className="prompt-inner">
        <span><kbd>TAB</kbd>MOVE</span>
        <span><kbd>← →</kbd>MENU</span>
        <span><kbd>ENTER</kbd>SELECT</span>
        <span><kbd>ESC</kbd>BACK</span>
      </div>
    </div>
  );
}
