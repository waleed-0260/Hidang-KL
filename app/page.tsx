import { Hero }             from "@/components/sections/Hero";
import { HidangWay }        from "@/components/sections/HidangWay";
import { OurStory }         from "@/components/sections/OurStory";
import { DulangFavourites } from "@/components/sections/DulangFavourites";
import { TrustStrip }       from "@/components/sections/TrustStrip";
import { Testimonials }     from "@/components/sections/Testimonials";
import { PracticalInfo }    from "@/components/sections/PracticalInfo";
import { CTABanner }        from "@/components/sections/CTABanner";

export default function HomePage() {
  return (
    <>
      <Hero />
      <HidangWay />
      <OurStory />
      <DulangFavourites />
      <TrustStrip />
      <Testimonials />
      <PracticalInfo />
      <CTABanner />
    </>
  );
}
