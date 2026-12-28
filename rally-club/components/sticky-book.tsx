"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";

/**
 * Phone-only booking button that stays within reach while scrolling.
 * On an event page it jumps to the booking form, and hides once the form
 * (or the footer) is on screen so it never covers anything.
 */
export function StickyBook() {
  const pathname = usePathname() ?? "/";
  const [show, setShow] = useState(false);
  const isEventPage = /^\/events\/[^/]+$/.test(pathname);
  const hidden =
    pathname === "/events" ||
    pathname.startsWith("/admin") ||
    pathname.startsWith("/legal") ||
    pathname.endsWith("/confirmation") ||
    ["/contact", "/partners"].includes(pathname);

  useEffect(() => {
    if (hidden) return;
    const onScreen = (selector: string) => {
      const el = document.querySelector(selector);
      if (!el) return false;
      const { top, bottom } = el.getBoundingClientRect();
      return top < window.innerHeight && bottom > 0;
    };
    const update = () => {
      // Event pages without an open booking form get no button.
      const hasTarget = !isEventPage || Boolean(document.getElementById("booking-widget"));
      setShow(
        hasTarget &&
          window.scrollY > 500 &&
          !onScreen("footer") &&
          !(isEventPage && onScreen("#booking-widget"))
      );
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [hidden, isEventPage, pathname]);

  if (hidden || !show) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-cream/95 px-5 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-sm lg:hidden">
      <Button asChild className="w-full">
        {isEventPage ? (
          <a href="#booking-widget">Book your spot</a>
        ) : (
          <Link href="/events">Book an event</Link>
        )}
      </Button>
    </div>
  );
}
