import HeroSection from "@/components/HeroSection"
import CategorySection from "@/components/CategorySection"
import FeaturedProducts from "@/components/FeaturedProducts"
import PromotionalBanner from "@/components/PromotionalBanner"

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <HeroSection />
      <PromotionalBanner />
      <CategorySection />
      <FeaturedProducts />
    </main>
  )
}
