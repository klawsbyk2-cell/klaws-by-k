'use client';

import React from 'react';
import { GALLERY_CATEGORIES } from '@/data/gallery';

interface GalleryFilterProps {
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
  itemCount: number;
}

export default function GalleryFilter({
  selectedCategory,
  onSelectCategory,
  itemCount,
}: GalleryFilterProps) {
  return (
    <div className="flex items-center justify-between flex-wrap gap-4 mb-10 pb-4 border-b border-[#EBDDE0]">
      <div className="flex items-center gap-2 overflow-x-auto py-2 no-scrollbar">
        {GALLERY_CATEGORIES.map((cat) => {
          const isSelected = selectedCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => onSelectCategory(cat)}
              className={`text-xs font-semibold uppercase tracking-wider px-4 py-2 rounded-full transition-all shrink-0 cursor-pointer ${
                isSelected
                  ? 'bg-[#33272B] text-[#FFFDFB] shadow-sm'
                  : 'bg-[#FFFDFB] text-[#33272B]/75 hover:bg-[#EBDDE0]/50 hover:text-[#33272B] border border-[#EBDDE0]'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      <span className="text-xs text-[#33272B]/60 font-body">
        Showing <strong>{itemCount}</strong> {itemCount === 1 ? 'set' : 'sets'}
      </span>
    </div>
  );
}
