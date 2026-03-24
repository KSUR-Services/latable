import type { Metadata } from "next";
import DemoPageClient from "./client";

export const metadata: Metadata = {
  title: "Le Petit Comptoir - Demo Restaurant | La Table",
  description: "See what a restaurant website built with La Table looks like. Beautiful, mobile-first design with menu, photo gallery, and reservations.",
  openGraph: {
    title: "Le Petit Comptoir - Demo Restaurant | La Table",
    description: "See what a restaurant website built with La Table looks like.",
  },
};

export default function DemoPage() {
  return <DemoPageClient />;
}
