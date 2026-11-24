'use client';

import React from 'react';
import Image from 'next/image';
import { Sparkles, MessageCircle, Eye } from 'lucide-react';
import { useToast } from '@/context/ToastContext';
import { copyAndOpenInstagramDM } from '@/lib/utils';
import AspectPlaceholder from '../ui/AspectPlaceholder';

export interface PortfolioCardProps {
  id: string;
  title: string;
  category?: string;
  description?: string;
  image?: string;
  shape?: string;
  finish?: string;
  tags?: string[];
  isAvailable?: boolean;
  isCustomConcept?: boolean;
  conceptBadge?: string;
  onView?: () => void;
  aspectRatio?: 'square' | 'portrait' | 'tall';
}

export default function PortfolioCard({
  title,
  category,
  description,
  image,
  shape,
  finish,
  tags,
  isCustomConcept,
  onView,
  aspectRatio = 'portrait',
}: PortfolioCardProps) {
  const { showToast } = useToast();

  const handleEnquire = async (e: React.MouseEvent) => {
    e.stopPropagation();
    const message = isCustomConcept || !image
      ? `Hi Kritika! I'd love to request a customized design set: "${title}". I have my own reference / sizing details to share.`
      : `Hi Kritika! I'd love to enquire about "${title}".`;

    await copyAndOpenInstagramDM(message, () => {
      showToast(
        'Enquiry copied to clipboard!',
        'Opening Instagram DM. Please paste and send your message to Kritika!'
      );
    });
  };

  const ratioClass = {
    square: 'aspect-square',
    portrait: 'aspect-[4/5]',
    tall: 'aspect-[3/4]',
  }[aspectRatio];

  return (
    <div
      onClick={onView}
      className="group relative rounded-2xl bg-[#FFFDFB] border border-[#EBDDE0] hover:border-[#E9C58D] overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col cursor-pointer"
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onView?.();
        }
      }}
      aria-label={`View design ${title}`}
    >
      {/* Media Container */}
      <div className={`relative w-full ${ratioClass} overflow-hidden bg-[#EBDDE0]/30`}>
        {image ? (
          <>
            <Image
              src={image}
              alt={title}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover transform group-hover:scale-105 transition-transform duration-700"
            />
            {/* Hover overlay button */}
            <div className="absolute inset-0 bg-[#33272B]/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3 p-4">
              <span className="w-10 h-10 rounded-full bg-[#FFFDFB] text-[#33272B] flex items-center justify-center shadow-lg transform translate-y-2 group-hover:translate-y-0 transition-transform">
                <Eye className="w-5 h-5" />
              </span>
            </div>
          </>
        ) : (
          <AspectPlaceholder
            aspectRatio={aspectRatio}
            title={title}
            category={category}
            subtitle={description}
            onEnquire={() => {
              const message = `Hi Kritika! I'd love to consult about a customized set based on "${title}".`;
              copyAndOpenInstagramDM(message, () => {
                showToast(
                  'Enquiry copied to clipboard!',
                  'Opening Instagram DM. Please paste and send your message to Kritika!'
                );
              });
            }}
          />
        )}

        {/* Single Non-Overlapping Top Floating Badge */}
        {category && (
          <div className="absolute top-3 left-3 pointer-events-none z-20">
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#FFFDFB]/95 text-[10px] font-semibold uppercase tracking-wider text-[#33272B] shadow-xs border border-[#EBDDE0]">
              <Sparkles className="w-3 h-3 text-[#E9C58D]" />
              <span>{category}</span>
            </span>
          </div>
        )}
      </div>

      {/* Card Info Details */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between gap-2 mb-1">
            <h4 className="font-display text-lg sm:text-xl font-semibold text-[#33272B] group-hover:text-[#F3A9B8] transition-colors leading-snug line-clamp-1">
              {title}
            </h4>
          </div>

          {description && (
            <p className="text-xs text-[#33272B]/75 line-clamp-2 leading-relaxed font-body">
              {description}
            </p>
          )}

          {/* Shape & Finish Attributes */}
          {(shape || finish) && (
            <div className="mt-3 flex items-center gap-2 text-[10px] uppercase tracking-wider text-[#33272B]/60 font-body">
              {shape && <span className="bg-[#EBDDE0]/40 px-2 py-0.5 rounded-md">{shape}</span>}
              {finish && <span className="bg-[#EBDDE0]/40 px-2 py-0.5 rounded-md">{finish}</span>}
              {(isCustomConcept || !image) && (
                <span className="bg-[#E9C58D]/30 text-[#33272B] px-2 py-0.5 rounded-md font-semibold">
                  Custom Sizing
                </span>
              )}
            </div>
          )}
        </div>

        {/* Action Button */}
        <div className="mt-4 pt-3 border-t border-[#EBDDE0]/50 flex items-center justify-between">
          <span className="text-[11px] font-medium text-[#33272B]/60 group-hover:text-[#33272B] transition-colors">
            {isCustomConcept || !image ? 'Customized Order' : 'Tap to view'}
          </span>
          <button
            type="button"
            onClick={handleEnquire}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#33272B] hover:text-[#F3A9B8] p-1 transition-colors cursor-pointer"
            title="Enquire on Instagram"
          >
            <MessageCircle className="w-3.5 h-3.5 text-[#F3A9B8]" />
            <span>{isCustomConcept || !image ? 'Request Custom' : 'Enquire'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
