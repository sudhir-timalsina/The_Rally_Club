import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { Button } from "@/components/ui/button";

const STEPS = [
  {
    title: "Pick an event",
    body: "Padel, pilates, a workshop or a social. Choose whatever sounds like fun to you.",
  },
  {
    title: "Book your spot",
    body: "It takes a couple of minutes, and you can book for yourself or bring friends.",
  },
  {
    title: "Come and say hello",
    body: "Arriving alone is completely normal. We’ll introduce you as soon as you get there.",
  },
];

export function FirstRally() {
  return (
    <section className="hairline">
      <div className="container-edit py-16 sm:py-24">
        <SectionHeading title="Your first time at The Rally Club" align="center" className="mb-14" />
        <ol className="grid gap-10 md:grid-cols-3 md:gap-8">
          {STEPS.map((step, i) => (
            <li key={step.title}>
              <Reveal delay={i * 0.1} className="text-center">
                <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-blush font-display text-2xl">
                  {i + 1}
                </span>
                <h3 className="mt-5 font-display text-xl">{step.title}</h3>
                <p className="mx-auto mt-2 max-w-xs leading-relaxed text-chocolate/70">{step.body}</p>
              </Reveal>
            </li>
          ))}
        </ol>
        <div className="mt-12 flex justify-center">
          <Button asChild variant="secondary">
            <Link href="/events">See events</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
