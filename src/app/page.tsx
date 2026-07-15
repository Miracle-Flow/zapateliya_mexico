import VideoHero from "@/sections/VideoHero"
import Ticker from "@/components/Ticker"
import VogueFeature from "@/sections/VogueFeature"
import FeaturedProducts from "@/sections/FeaturedProducts"
import AboutTeaser from "@/sections/AboutTeaser"
import VisitUs from "@/sections/VisitUs"

export default function HomePage() {
  return (
    <>
      {/* 1. Scroll-driven video hero */}
      <VideoHero />

      {/* 2. Rolling ticker — botas · sombreros · cintos */}
      <Ticker />

      {/* 3. The Vogue feature */}
      <VogueFeature />

      {/* 4. Real products from the shelves */}
      <FeaturedProducts />

      {/* 5. Our story */}
      <AboutTeaser />

      {/* 6. Address, hours, phone */}
      <VisitUs />
    </>
  )
}
