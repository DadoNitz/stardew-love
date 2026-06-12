import SmoothScroll from "@/components/shared/SmoothScroll";
import NavDots from "@/components/shared/NavDots";
import Navbar from "@/components/shared/Navbar";
import HeroSection from "@/components/hero/HeroSection";
import TimelineSection from "@/components/timeline/TimelineSection";
import MapSection from "@/components/map/MapSection";
import GreenhouseSection from "@/components/greenhouse/GreenhouseSection";
import CeremonySection from "@/components/ceremony/CeremonySection";
import FinaleSection from "@/components/finale/FinaleSection";

export default function Home() {
  return (
    <SmoothScroll>
      <Navbar />
      <NavDots />
      <main className="relative">
        <HeroSection />
        <TimelineSection />
        <MapSection />
        <GreenhouseSection />
        <CeremonySection />
        <FinaleSection />
      </main>
    </SmoothScroll>
  );
}
