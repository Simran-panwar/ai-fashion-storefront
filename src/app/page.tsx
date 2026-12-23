import { Suspense } from "react";
import { catalog } from "@/data/catalog";
import { DiscoveryExperience } from "@/components/discovery/DiscoveryExperience";

export default function Home() {
  return (
    <Suspense fallback={<main className="p-8">Loading discovery…</main>}>
      <DiscoveryExperience initialItems={catalog.slice(0, 12)} />
    </Suspense>
  );
}
