import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site-config";
import { CourtLines } from "@/components/court-lines";
import { cn } from "@/lib/utils";

export function WhatsAppCta({
  variant = "banner",
  className,
}: {
  variant?: "banner" | "inline";
  className?: string;
}) {
  const url = siteConfig.contact.whatsappUrl;
  const linkProps = url
    ? { href: url, target: "_blank", rel: "noopener noreferrer" }
    : { href: "/contact" };

  if (variant === "inline") {
    return (
      <Button asChild variant="whatsapp" className={className}>
        <a {...linkProps}>
          <MessageCircle size={17} /> {url ? "Join the WhatsApp Community" : "Ask to join"}
        </a>
      </Button>
    );
  }

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-sm bg-chocolate text-cream px-6 py-10 sm:px-12 sm:py-14 flex flex-col sm:flex-row items-center justify-between gap-6",
        className
      )}
    >
      <CourtLines className="-right-6 -top-24 h-[26rem] rotate-[24deg] text-cream/10" />
      <div className="relative text-center sm:text-left">
        <p className="eyebrow text-cream/55 mb-3">The Rally Club community</p>
        <h3 className="font-display text-2xl sm:text-3xl max-w-md">
          Come alone. Leave with people.
        </h3>
        <p className="text-cream/70 mt-2 max-w-sm text-sm">
          Join the WhatsApp community for event announcements, chat, and a warm welcome before you even arrive.
        </p>
      </div>
      <Button asChild variant="pink" size="lg" className="relative shrink-0">
        <a {...linkProps}>
          <MessageCircle size={18} /> {url ? "Join the Community" : "Ask to join"}
        </a>
      </Button>
    </div>
  );
}
