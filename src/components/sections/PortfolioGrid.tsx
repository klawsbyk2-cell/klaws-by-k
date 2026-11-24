'use client';

import React, { useState } from 'react';
import PortfolioCard from './PortfolioCard';
import Lightbox, { LightboxImage } from '../ui/Lightbox';
import { NailDesign } from '@/types';

interface PortfolioGridProps {
  items: NailDesign[];
}

export default function PortfolioGrid({ items }: PortfolioGridProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const lightboxImages: LightboxImage[] = items.map((item) => ({
    id: item.id,
    title: item.name,
    image: item.image,
    category: item.category,
    description: item.description,
    tags: item.tags,
    alt: `${item.name} by KLAWS BY K`,
  }));

  return (
    <>
      {/* Asymmetric Mixed Image Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        {items.map((item, idx) => {
          // Asymmetric ratio variance for editorial feel
          const ratio = idx === 0 || idx === 3 ? 'tall' : idx % 2 === 0 ? 'portrait' : 'square';
          return (
            <div
              key={item.id}
              className={idx === 0 ? 'sm:col-span-2 lg:col-span-1 lg:row-span-1' : ''}
            >
              <PortfolioCard
                id={item.id}
                title={item.name}
                category={item.category}
                description={item.description}
                image={item.image}
                shape={item.shape}
                finish={item.finish}
                tags={item.tags}
                aspectRatio={ratio}
                onView={() => setLightboxIndex(idx)}
              />
            </div>
          );
        })}
      </div>

      {/* Accessible Lightbox Modal */}
      <Lightbox
        images={lightboxImages}
        currentIndex={lightboxIndex ?? 0}
        isOpen={lightboxIndex !== null}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(newIndex) => setLightboxIndex(newIndex)}
      />
    </>
  );
}
