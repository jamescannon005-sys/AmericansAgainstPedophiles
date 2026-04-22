import type { Metadata } from 'next';
import Hero from '@/components/Hero';
import FeaturedProducts from '@/components/FeaturedProducts';
import CategoryTiles from '@/components/CategoryTiles';
import MissionBanner from '@/components/MissionBanner';
import BestSellers from '@/components/BestSellers';
import Testimonials from '@/components/Testimonials';
import NewsletterSignup from '@/components/NewsletterSignup';

export const metadata: Metadata = {
  title: 'SENTINEL — Protect Kids. Stand Against Exploitation.',
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <CategoryTiles />
      <FeaturedProducts />
      <MissionBanner />
      <BestSellers />
      <Testimonials />
      <NewsletterSignup />
    </>
  );
}
