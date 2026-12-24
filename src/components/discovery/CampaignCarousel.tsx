"use client";

import { useCallback } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { banners } from "@/data/banners";

export function CampaignCarousel() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, [Autoplay({ delay: 5000 })]);
  const previous = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const next = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  const positionClasses = {
    left: "items-start text-left",
    right: "items-end text-right",
    center: "items-center text-center",
  };

  return (
    <section className="relative mt-5 overflow-hidden" aria-label="Promotional campaigns">
      <div ref={emblaRef} className="overflow-hidden">
        <div className="flex">
          {banners.map((banner, index) => (
            <div key={banner.id} className="relative min-w-0 flex-[0_0_100%]">
              <div className="relative aspect-[16/7] min-h-72">
                <picture>
                  <source media="(max-width: 767px)" srcSet={banner.mobileImage} />
                  <Image src={banner.desktopImage} alt={banner.title} fill unoptimized priority={index === 0} sizes="100vw" className="object-cover" />
                </picture>
                <div className="absolute inset-0 bg-black" style={{ opacity: banner.overlayOpacity / 100 }} />
                <div className={`absolute inset-0 flex flex-col justify-end px-8 pb-10 text-white md:px-14 ${positionClasses[banner.textPosition]}`}>
                  <h1 className="max-w-xl text-4xl font-medium md:text-6xl">{banner.title}</h1>
                  <p className="mt-3 max-w-xl text-sm md:text-base">{banner.subtitle}</p>
                  <Link href={banner.ctaLink} className="mt-6 inline-block self-auto rounded-sm bg-white px-5 py-3 text-xs font-bold uppercase text-stone-950">{banner.ctaText}</Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <button type="button" aria-label="Previous banner" onClick={previous} className="absolute left-3 top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-full bg-white/90"><ChevronLeft size={20} /></button>
      <button type="button" aria-label="Next banner" onClick={next} className="absolute right-3 top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-full bg-white/90"><ChevronRight size={20} /></button>
    </section>
  );
}
