'use client';

import React from 'react';
import { Sparkles, MessageCircle, Paintbrush } from 'lucide-react';

interface AspectPlaceholderProps {
  aspectRatio?: 'square' | 'portrait' | 'tall' | 'wide';
  title?: string;
  category?: string;
  subtitle?: string;
  className?: string;
  onEnquire?: () => void;
}

export default function AspectPlaceholder({
  aspectRatio = 'portrait',
  title = 'Customized Design',
  category,
  subtitle = 'We accept customized designs! Share your reference photos, moodboards, or custom sizing.',
  className = '',
  onEnquire,
}: AspectPlaceholderProps) {
  const ratioClasses = {
    square: 'aspect-square',
    portrait: 'aspect-[4/5]',
    tall: 'aspect-[3/4]',
    wide: 'aspect-[16/9]',
  }[aspectRatio];

  return (
    <div
      className={`relative w-full ${ratioClasses} rounded-2xl bg-gradient-to-b from-[#FFFDFB] via-[#EBDDE0]/40 to-[#FFFDFB] border border-[#E9C58D]/40 p-6 flex flex-col items-center justify-between text-center overflow-hidden shadow-2xs group ${className}`}
      role="region"
      aria-label={`${title} customized design`}
    >
      {/* Decorative ambient auras */}
      <div className="absolute -top-12 -right-12 w-32 h-32 rounded-full bg-[#F3A9B8]/20 blur-xl pointer-events-none" />
      <div className="absolute -bottom-12 -left-12 w-32 h-32 rounded-full bg-[#E9C58D]/20 blur-xl pointer-events-none" />

      {/* Center Graphic & Information */}
      <div className="flex flex-col items-center justify-center my-auto px-4 relative z-10">
        <div className="w-14 h-14 rounded-2xl bg-[#FFFDFB] border border-[#E9C58D]/60 flex items-center justify-center mb-3 text-[#F3A9B8] shadow-xs group-hover:scale-105 transition-transform duration-300">
          <Paintbrush className="w-6 h-6 text-[#E9C58D]" />
        </div>
        <span className="font-display text-lg sm:text-xl text-[#33272B] font-semibold tracking-wide leading-snug">
          Customized Design
        </span>
        <p className="text-xs text-[#33272B]/75 mt-2 max-w-[220px] leading-relaxed font-body">
          {subtitle || 'We accept custom designs! Share your reference photos, moodboards, or custom sizing.'}
        </p>
      </div>

      {/* Bottom Status / Consultation Trigger */}
      <div className="w-full flex flex-col items-center gap-2 pt-3 relative z-10 border-t border-[#EBDDE0]/50">
        <span className="text-[10px] text-[#33272B]/60 tracking-wider uppercase font-medium">
          Handcrafted to Your Reference
        </span>
        {onEnquire && (
          <button
            type="button"
            onClick={onEnquire}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#33272B] hover:text-[#F3A9B8] transition-colors py-1.5 px-3.5 rounded-full hover:bg-white shadow-2xs border border-[#EBDDE0] cursor-pointer"
          >
            <MessageCircle className="w-3.5 h-3.5 text-[#F3A9B8]" />
            <span>Consult on Custom Design</span>
          </button>
        )}
      </div>
    </div>
  );
}
