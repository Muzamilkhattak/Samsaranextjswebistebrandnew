import type { Metadata } from "next";
import LaserHairRemovalHero from "./LaserHairRemovalHero";

export const metadata: Metadata = {
  title: "Laser Hair Removal in Plantation, FL | Samsara Aesthetics & Wellness",
  description:
    "Say goodbye to shaving and waxing with advanced Triton Laser Hair Removal at Samsara Aesthetics & Wellness in Plantation, FL. Safe, virtually painless, and long-lasting results.",
};

export default function LaserHairRemovalLandingPage() {
  return <LaserHairRemovalHero />;
}
