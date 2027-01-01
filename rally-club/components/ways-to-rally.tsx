import Link from "next/link";
import { ArchImage } from "@/components/arch-image";
import { Reveal } from "@/components/reveal";
import { cn } from "@/lib/utils";

const WAYS = [
  {
    title: "Padel",
    body: "Active without feeling like a workout. Turn up solo and you already have something in common.",
    src: "/images/apres-rally/racket-basket.jpg",
    alt: "Padel rackets and a basket of balls beside the court",
    tone: "blush" as const,
  },
  {
    title: "Pilates and wellness",
    body: "Slow down, stretch out and try something new alongside women doing the same.",
    src: "/images/apres-rally/mat-stretch-bw.jpg",
    alt: "An instructor stretching on a mat",
    tone: "beige" as const,
  },
  {
    title: "Socials and workshops",
    body: "Coffee, food, drinks and creative afternoons, where friendship is what happens next.",
    src: "/images/apres-rally/toast-laughing.jpg",
    alt: "Two women laughing and raising a toast",
    tone: "blush" as const,
  },
];

export function WaysToRally() {
  return (
    <div className="grid gap-14 md:grid-cols-3 md:gap-8 lg:gap-12">
      {WAYS.map((way, i) => (
        <Reveal key={way.title} delay={i * 0.1} className={cn(i === 1 && "md:mt-16")}>
          <Link href="/events" className="group block">
            <ArchImage
              src={way.src}
              alt={way.alt}
              tone={way.tone}
              sizes="(max-width: 768px) 80vw, 30vw"
              className="transition-transform duration-500 ease-editorial group-hover:-translate-y-2"
            />
            <h3 className="mt-8 font-display text-2xl">{way.title}</h3>
            <p className="mt-2 max-w-sm leading-relaxed text-chocolate/70">{way.body}</p>
          </Link>
        </Reveal>
      ))}
    </div>
  );
}
