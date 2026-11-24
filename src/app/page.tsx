'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Sparkles, ExternalLink } from 'lucide-react';
import InstagramIcon from '@/components/ui/InstagramIcon';
import HeroSection from '@/components/sections/HeroSection';
import CategoryCard from '@/components/sections/CategoryCard';
import PortfolioGrid from '@/components/sections/PortfolioGrid';
import AboutSection from '@/components/sections/AboutSection';
import SectionHeading from '@/components/ui/SectionHeading';
import InstagramCTA from '@/components/ui/InstagramCTA';
import Lightbox, { LightboxImage } from '@/components/ui/Lightbox';
import { COLLECTIONS_DATA } from '@/data/collections';
import { GALLERY_DATA } from '@/data/gallery';
import { useToast } from '@/context/ToastContext';
import { copyAndOpenInstagramDM, INSTAGRAM_HANDLE } from '@/lib/utils';

export default function HomePage() {
  const { showToast } = useToast();
  const [selectedInstaIdx, setSelectedInstaIdx] = useState<number | null>(null);

  // Curated selected designs for homepage portfolio (first 6 real works)
  const selectedPortfolio = COLLECTIONS_DATA.slice(0, 6);

  // Curated actual Instagram feed photography
  const instagramFeedItems = GALLERY_DATA.slice(0, 6);

  const instagramLightboxImages: LightboxImage[] = instagramFeedItems.map((item) => ({
    id: item.id,
    title: item.title,
    image: item.image,
    category: item.category,
    description: item.description,
    tags: item.tags,
    alt: item.alt,
  }));

  const handleCopyAndOpenInsta = async () => {
    const message = "Hi Kritika! I'm loving your work on the KLAWS BY K website and want to enquire about ordering a custom set or booking an appointment.";
    await copyAndOpenInstagramDM(message, () => {
      showToast(
        'Enquiry copied to clipboard!',
        'Opening Instagram DM. Please paste and send your message to Kritika!'
      );
    });
  };

  return (
    <div className="flex flex-col gap-16 md:gap-24 pb-20">
      {/* 1. Hero Section */}
      <HeroSection />

      {/* 2. Featured Categories: Press-Ons vs Physical Services */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full" aria-label="Core Offerings">
        <SectionHeading
          eyebrow="Signature Offerings"
          title="Designed for Everyday Luxury"
          description="Whether you need reusable custom press-on sets delivered anywhere across India, or a dedicated in-studio appointment in Ulhasnagar & Kalyan, Kritika crafts nails that speak your style."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          <CategoryCard
            title="Custom &amp; Personalized Press-Ons"
            subtitle="Handcrafted &amp; Reusable"
            description="Salon-grade gel enhancements tailored to your natural nail measurements by Kritika. We accept custom reference designs, moodboards, and unique colorways."
            image="/images/services/service-pressons.jpg"
            highlights={[
              'Customized to your reference pictures & aesthetic',
              'Fitted to your natural nail curves & sizing',
              'Reusable luxury with high-grade salon gels',
              'Fast delivery across India with full prep kits',
            ]}
            ctaLabel="Explore Press-On Collections"
            ctaHref="/collections"
            badge="Customized Designs"
            delay={0.1}
          />

          <CategoryCard
            title="Physical Nail Services"
            subtitle="Studio Appointments"
            description="Meticulous in-studio nail appointments in Ulhasnagar & Kalyan, Maharashtra. Focused on structured overlays, flawless cuticle care, and bespoke art by Kritika."
            image="/images/services/service-gel.jpg"
            highlights={[
              'Dry-manicure & gentle cuticle care',
              'Gel overlays and structured apex enhancements',
              'Bespoke hand-painted nail designs',
              'Sanitized studio hygiene standards',
            ]}
            ctaLabel="View Services & Booking Guide"
            ctaHref="/services"
            badge="Studio Appointments"
            delay={0.2}
          />
        </div>
      </section>

      {/* 3. Selected Nail-Art Portfolio */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full" aria-label="Selected Portfolio">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.25em] text-[#33272B]/70 mb-2">
              <Sparkles className="w-3.5 h-3.5 text-[#E9C58D]" />
              <span>Curated Portfolio</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold text-[#33272B]">
              Selected Nail Artistry
            </h2>
          </div>
          <Link
            href="/gallery"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#33272B] hover:text-[#F3A9B8] transition-colors self-start md:self-auto py-2"
          >
            <span>View All Designs</span>
            <ArrowRight className="w-4 h-4 text-[#F3A9B8]" />
          </Link>
        </div>

        {/* Asymmetric Portfolio Grid */}
        <PortfolioGrid items={selectedPortfolio} />
      </section>

      {/* 4. Brand Introduction & Philosophy */}
      <AboutSection />

      {/* 5. Instagram Gallery Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full" aria-label="Instagram Showcase">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EBDDE0]/40 text-xs font-semibold uppercase tracking-[0.2em] text-[#33272B] mb-3">
            <InstagramIcon className="w-3.5 h-3.5 text-[#F3A9B8]" />
            <span>{INSTAGRAM_HANDLE} on Instagram</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#33272B]">
            Follow the Artistry
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#33272B]/75 font-body">
            Fresh sets, behind-the-scenes techniques, and client spotlights. Tap any photo to view in detail or message Kritika directly.
          </p>
        </div>

        {/* 6-Grid of Actual Instagram Photography */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
          {instagramFeedItems.map((item, idx) => (
            <div
              key={item.id}
              onClick={() => setSelectedInstaIdx(idx)}
              className="group relative aspect-square rounded-2xl overflow-hidden bg-[#EBDDE0]/40 border border-[#EBDDE0] hover:border-[#E9C58D] cursor-pointer shadow-xs hover:shadow-md transition-all"
              role="button"
              tabIndex={0}
              aria-label={`View Instagram photo: ${item.title}`}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedInstaIdx(idx);
                }
              }}
            >
              {item.image && (
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
                  className="object-cover transform group-hover:scale-110 transition-transform duration-500"
                />
              )}
              <div className="absolute inset-0 bg-[#33272B]/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-[#FFFDFB]">
                <InstagramIcon className="w-6 h-6 text-[#FFFDFB]" />
              </div>
            </div>
          ))}
        </div>

        {/* View & DM on Instagram button */}
        <div className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={handleCopyAndOpenInsta}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#FFFDFB] text-[#33272B] border border-[#EBDDE0] hover:border-[#F3A9B8] hover:text-[#F3A9B8] transition-colors shadow-xs cursor-pointer"
          >
            <InstagramIcon className="w-4 h-4 text-[#F3A9B8]" />
            <span>Chat with Kritika on Instagram</span>
            <ExternalLink className="w-3.5 h-3.5 opacity-60" />
          </button>
        </div>

        {/* Lightbox for Instagram Section */}
        <Lightbox
          images={instagramLightboxImages}
          currentIndex={selectedInstaIdx ?? 0}
          isOpen={selectedInstaIdx !== null}
          onClose={() => setSelectedInstaIdx(null)}
          onNavigate={(newIdx) => setSelectedInstaIdx(newIdx)}
        />
      </section>

      {/* 6. Instagram Direct Enquiry Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <InstagramCTA
          title="Ready for your next obsession?"
          tagline="Classy, glossy and always on point."
          description={`Send ${INSTAGRAM_HANDLE} a DM with your dream nail reference, sizing details, or service enquiry. Kritika responds promptly with custom guidance!`}
          customEnquiry="Hi Kritika! I'd love to enquire about ordering a custom nail set from KLAWS BY K."
        />
      </div>
    </div>
  );
}
