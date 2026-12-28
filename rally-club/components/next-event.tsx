import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CategoryIcon } from "@/components/category-icon";
import { Reveal } from "@/components/reveal";
import { formatEventDate, formatEventTime, formatGBP } from "@/lib/utils";
import type { RallyEvent } from "@/types";

export function spacesLeft(event: RallyEvent) {
  return event.capacity === null ? null : Math.max(event.capacity - event.spots_taken, 0);
}

/** The next bookable event, shown large near the top of the homepage. */
export function NextEvent({ event }: { event: RallyEvent }) {
  const left = spacesLeft(event);

  return (
    <section className="hairline bg-blush/40">
      <div className="container-edit py-14 sm:py-20">
        <Reveal>
          <div className="grid overflow-hidden rounded-sm border border-line bg-bone shadow-lifted lg:grid-cols-2">
            <div className="relative aspect-[4/3] bg-beige lg:aspect-auto lg:min-h-[420px]">
              {event.image_url ? (
                <Image
                  src={event.image_url}
                  alt={event.title}
                  fill
                  sizes="(max-width: 1024px) 90vw, 50vw"
                  className="object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center text-taupe-dark">
                  <CategoryIcon category={event.category} size={40} />
                </div>
              )}
            </div>

            <div className="flex flex-col justify-center p-7 sm:p-12">
              <p className="text-sm text-chocolate/60">Next event</p>
              <h2 className="mt-2 text-display-md">{event.title}</h2>
              <div className="mt-6 flex flex-col gap-3 text-chocolate/75">
                <p className="flex items-center gap-3">
                  <Calendar size={16} className="shrink-0 text-taupe-dark" />
                  {formatEventDate(event.event_date)}, {formatEventTime(event.start_time)}
                </p>
                <p className="flex items-center gap-3">
                  <MapPin size={16} className="shrink-0 text-taupe-dark" />
                  {event.location_name}, {event.location_area}
                </p>
              </div>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
                <Button asChild size="lg">
                  <Link href={`/events/${event.slug}`}>
                    Book your spot <ArrowRight size={16} />
                  </Link>
                </Button>
                <p>
                  <span className="font-display text-2xl">{formatGBP(event.price_pence)}</span>
                  {left !== null && (
                    <span className="ml-3 text-sm text-chocolate/60">
                      {left} {left === 1 ? "space" : "spaces"} left
                    </span>
                  )}
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
