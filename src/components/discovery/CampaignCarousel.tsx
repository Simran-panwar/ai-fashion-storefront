"use client";

import { useCallback } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

const slides = [
  {
    image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b",
    eyebrow: "New season",
    title: "The occasion edit",
    link: "/?cat=dresses",
    alt: "Woman wearing an occasion dress",
  },
  {
    image: "https://images.unsplash.com/photo-1523398002811-999ca8dec234",
    eyebrow: "Everyday staples",
    title: "Modern workwear",
    link: "/?cat=outerwear",
    alt: "Man styling a modern shirt",
  },
  {
    image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2",
    eyebrow: "New arrivals",
    title: "Footwear favourites",
    link: "/?cat=footwear",
    alt: "Fashion footwear on a neutral background",
  },
];

export function CampaignCarousel() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, [Autoplay({ delay: 5000 })]);
  const previous = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const next = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  return (
    <section className="relative mt-5 overflow-hidden" aria-label="Featured campaigns">
      <div ref={emblaRef} className="overflow-hidden">
        <div className="flex">
          {slides.map((slide) => (
            <div key={slide.image} className="relative min-w-0 flex-[0_0_100%]">
              <div className="relative aspect-[16/7] min-h-72">
                <Image src={`${slide.image}?auto=format&fit=crop&w=1600&q=85`} alt={slide.alt} fill unoptimized priority={slide === slides[0]} sizes="100vw" className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-r from-black/55 via-black/15 to-transparent" />
                <div className="absolute inset-x-0 bottom-10 px-8 text-white md:px-14">
                  <p className="text-xs font-semibold uppercase tracking-[0.24em]">{slide.eyebrow}</p>
                  <h1 className="mt-3 max-w-xl text-4xl font-medium md:text-6xl">{slide.title}</h1>
                  <Link href={slide.link} className="mt-6 inline-block rounded-sm bg-white px-5 py-3 text-xs font-bold uppercase text-stone-950">Shop now</Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <button type="button" aria-label="Previous campaign" onClick={previous} className="absolute left-3 top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-full bg-white/90"><ChevronLeft size={20} /></button>
      <button type="button" aria-label="Next campaign" onClick={next} className="absolute right-3 top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-full bg-white/90"><ChevronRight size={20} /></button>
    </section>
  );
}
