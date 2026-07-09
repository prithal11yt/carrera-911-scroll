import SmoothScroll from "@/components/SmoothScroll";
import Hero from "@/components/sections/Hero";
import Exterior from "@/components/sections/Exterior";
import Engine from "@/components/sections/Engine";
import PowerFlow from "@/components/sections/PowerFlow";
import Wheels from "@/components/sections/Wheels";
import Aero from "@/components/sections/Aero";
import Interior from "@/components/sections/Interior";
import Performance from "@/components/sections/Performance";
import FinalReveal from "@/components/sections/FinalReveal";
import BrandPage from "@/components/BrandPage";

export default function Home() {
  return (
    <SmoothScroll>
      <main className="grain relative">
        <Hero />
        <Exterior />
        <Engine />
        <PowerFlow />
        <Wheels />
        <Aero />
        <Interior />
        <Performance />
        <FinalReveal />
        <BrandPage />
      </main>
    </SmoothScroll>
  );
}
