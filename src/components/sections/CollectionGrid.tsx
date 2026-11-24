'use client';

import React, { useState, useMemo } from 'react';
import PortfolioCard from './PortfolioCard';
import Lightbox, { LightboxImage } from '../ui/Lightbox';
import { NailDesign } from '@/types';
import { COLLECTION_CATEGORIES } from '@/data/collections';
import { Sparkles, SlidersHorizontal } from 'lucide-react';

interface CollectionGridProps {
  designs: NailDesign[];
}

export default function CollectionGrid({ designs }: CollectionGridProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredDesigns = useMemo(() => {
    if (selectedCategory === 'All') return designs;
    return designs.filter((d) => d.category === selectedCategory);
  }, [designs, selectedCategory]);

  const lightboxImages: LightboxImage[] = useMemo(() => {
    return filteredDesigns.map((d) => ({
      id: d.id,
      title: d.name,
      image: d.image,
      category: d.category,
      description: d.description,
      tags: d.tags,
      alt: `${d.name} custom press-on nails`,
    }));
  }, [filteredDesigns]);

  return (
    <div>
      {/* Category Filter Tabs */}
      <div className="flex items-center justify-between flex-wrap gap-4 mb-10 pb-4 border-b border-[#EBDDE0]">
        <div className="flex items-center gap-2 overflow-x-auto py-2 no-scrollbar">
          <SlidersHorizontal className="w-4 h-4 text-[#33272B]/60 mr-2 shrink-0 hidden sm:block" />
          {COLLECTION_CATEGORIES.map((category) => {
            const isSelected = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`text-xs font-semibold uppercase tracking-wider px-4 py-2 rounded-full transition-all shrink-0 cursor-pointer ${
                  isSelected
                    ? 'bg-[#33272B] text-[#FFFDFB] shadow-sm'
                    : 'bg-[#FFFDFB] text-[#33272B]/75 hover:bg-[#EBDDE0]/50 hover:text-[#33272B] border border-[#EBDDE0]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <span className="text-xs text-[#33272B]/60 font-body">
          Showing <strong>{filteredDesigns.length}</strong> {filteredDesigns.length === 1 ? 'design' : 'designs'}
        </span>
      </div>

      {/* Grid of Designs */}
      {filteredDesigns.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8">
          {filteredDesigns.map((design, idx) => (
            <PortfolioCard
              key={design.id}
              id={design.id}
              title={design.name}
              category={design.category}
              description={design.description}
              image={design.image}
              shape={design.shape}
              finish={design.finish}
              tags={design.tags}
              isCustomConcept={design.isCustomConcept}
              conceptBadge={design.conceptBadge}
              aspectRatio="portrait"
              onView={() => setLightboxIndex(idx)}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-[#FFFDFB] rounded-3xl border border-[#EBDDE0] p-8">
          <Sparkles className="w-8 h-8 text-[#E9C58D] mx-auto mb-3" />
          <h3 className="font-display text-2xl text-[#33272B]">
            No designs found in this category
          </h3>
          <p className="text-sm text-[#33272B]/70 mt-2 font-body max-w-sm mx-auto">
            We are constantly handcrafting new sets. You can request a custom set in this style via Instagram.
          </p>
          <button
            type="button"
            onClick={() => setSelectedCategory('All')}
            className="mt-6 px-6 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#33272B] text-[#FFFDFB] hover:bg-[#F3A9B8] hover:text-[#33272B] transition-colors"
          >
            Reset Filters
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
  );
}
