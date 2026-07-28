import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { Hero } from "@/components/landing/hero";
import { StatsSection } from "@/components/landing/stats-section";
import { CategoryGrid } from "@/components/landing/category-grid";
import { FeaturedArtisans } from "@/components/landing/featured-artisans";
import { FeaturedBusinesses } from "@/components/landing/featured-businesses";
import { TrendingProducts } from "@/components/landing/trending-products";
import { NearbyShops } from "@/components/landing/nearby-shops";
import { HowItWorks } from "@/components/landing/how-it-works";
import { WhyChooseUs } from "@/components/landing/why-choose-us";
import { Testimonials } from "@/components/landing/testimonials";

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <StatsSection />
        <CategoryGrid />
        <FeaturedArtisans />
        <TrendingProducts />
        <FeaturedBusinesses />
        <NearbyShops />
        <HowItWorks />
        <WhyChooseUs />
        <Testimonials />
      </main>
      <SiteFooter />
    </>
  );
}
