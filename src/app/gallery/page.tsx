'use client';

import React, { useState, useMemo } from 'react';
import SectionHeading from '@/components/ui/SectionHeading';
import GalleryFilter from '@/components/sections/GalleryFilter';
import PortfolioCard from '@/components/sections/PortfolioCard';
import Lightbox, { LightboxImage } from '@/components/ui/Lightbox';
import InstagramCTA from '@/components/ui/InstagramCTA';
import { GALLERY_DATA } from '@/data/gallery';
import { Sparkles } from 'lucide-react';

export default function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems = useMemo(() => {
    if (selectedCategory === 'All') return GALLERY_DATA;
    return GALLERY_DATA.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  const lightboxImages: LightboxImage[] = useMemo(() => {
    return filteredItems.map((item) => ({
      id: item.id,
      title: item.title,
      image: item.image,
      category: item.category,
      description: item.description,
      tags: item.tags,
      alt: item.alt,
    }));
  }, [filteredItems]);

  return (
    <div className="py-12 md:py-20 flex flex-col gap-16 md:gap-24">
      {/* Page Title & Intro */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <SectionHeading
          eyebrow="Completed Portfolio"
          title="Nail Artistry Portfolio"
          description="A curated gallery of authentic, completed nail work by KLAWS BY K. Every set reflects meticulous hand-painted detail, structural balance, and radiant finishes."
        />

        {/* Category Filters */}
        <GalleryFilter
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          itemCount={filteredItems.length}
        />

        {/* Responsive Masonry / Asymmetric Image Grid */}
        {filteredItems.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filteredItems.map((item, idx) => (
              <PortfolioCard
                key={item.id}
                id={item.id}
                title={item.title}
                category={item.category}
                description={item.description}
                image={item.image}
                tags={item.tags}
                aspectRatio={item.aspectRatio}
                onView={() => setLightboxIndex(idx)}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-[#FFFDFB] rounded-3xl border border-[#EBDDE0] p-8">
            <Sparkles className="w-8 h-8 text-[#E9C58D] mx-auto mb-3" />
            <h3 className="font-display text-2xl text-[#33272B]">
              No designs found in this category
            </h3>
            <p className="text-sm text-[#33272B]/70 mt-2 font-body max-w-sm mx-auto">
              We frequently update our portfolio with authentic studio work.
            </p>
            <button
              type="button"
              onClick={() => setSelectedCategory('All')}
              className="mt-6 px-6 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#33272B] text-[#FFFDFB] hover:bg-[#F3A9B8] hover:text-[#33272B] transition-colors"
            >
              Reset Filter
            </button>
          </div>
        )}

        {/* Keyboard-Accessible Lightbox */}
        <Lightbox
          images={lightboxImages}
          currentIndex={lightboxIndex ?? 0}
          isOpen={lightboxIndex !== null}
          onClose={() => setLightboxIndex(null)}
          onNavigate={(newIdx) => setLightboxIndex(newIdx)}
        />
      </div>

      {/* Authenticity Guarantee Note */}
      <section className="bg-[#EBDDE0]/30 py-12 border-y border-[#EBDDE0]">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-xs uppercase tracking-[0.25em] font-semibold text-[#33272B]/60 mb-2">
            Authenticity Commitment
          </p>
          <h4 className="font-display text-2xl text-[#33272B]">
            100% Genuine Studio Photography
          </h4>
          <p className="mt-3 text-xs sm:text-sm text-[#33272B]/75 leading-relaxed font-body">
            We never use stock photos or AI-generated nail imagery. Every photograph in this gallery represents actual nail art completed for real clients and custom press-on customers.
          </p>
        </div>
      </section>

      {/* Instagram Conversion Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <InstagramCTA
          title="See something you love?"
          tagline="Handcrafted with care."
          description="Tap on any design to inspect the details, or send us a screenshot via Instagram DM to request a custom recreation or tailored colorway."
          customEnquiry="Hi KLAWS BY K! I'm browsing your gallery and love your nail artistry. Can I enquire about a custom set?"
        />
      </div>
    </div>
  );
}
