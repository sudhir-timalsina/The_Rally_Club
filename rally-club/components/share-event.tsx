"use client";

import { useState } from "react";
import { Check, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";

/**
 * Opens the phone's own share sheet (WhatsApp, Messages and so on).
 * Where the browser has none, copies the event link instead.
 */
export function ShareEvent({ title }: { title: string }) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");

  async function share() {
    const url = `${window.location.origin}${window.location.pathname}`;
    try {
      if (navigator.share) {
        await navigator.share({ title, text: `Fancy coming to ${title} with me?`, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      setStatus("copied");
    } catch (err) {
      // Closing the share sheet isn't a failure.
      if (err instanceof Error && err.name === "AbortError") return;
      setStatus("failed");
    }
    setTimeout(() => setStatus("idle"), 2500);
  }

  return (
    <Button type="button" variant="secondary" size="lg" onClick={share} className="w-full sm:w-auto">
      {status === "copied" ? <Check size={16} /> : <Share2 size={16} />}
      <span aria-live="polite">
        {status === "copied" ? "Link copied" : status === "failed" ? "Couldn’t copy link" : "Share with a friend"}
      </span>
    </Button>
  );
}
