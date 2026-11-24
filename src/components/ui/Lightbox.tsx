'use client';

import React, { useEffect, useCallback } from 'react';
import Image from 'next/image';
import { X, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import InstagramIcon from '@/components/ui/InstagramIcon';
import { motion, AnimatePresence } from 'framer-motion';
import { useToast } from '@/context/ToastContext';
import { copyAndOpenInstagramDM } from '@/lib/utils';
import AspectPlaceholder from './AspectPlaceholder';

export interface LightboxImage {
  id: string;
  title: string;
  image?: string;
  category?: string;
  description?: string;
  tags?: string[];
  alt?: string;
}

interface LightboxProps {
  images: LightboxImage[];
  currentIndex: number;
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (newIndex: number) => void;
}

export default function Lightbox({
  images,
  currentIndex,
  isOpen,
  onClose,
  onNavigate,
}: LightboxProps) {
  const { showToast } = useToast();
  const currentItem = images[currentIndex];

  const handlePrev = useCallback(() => {
    onNavigate((currentIndex - 1 + images.length) % images.length);
  }, [currentIndex, images.length, onNavigate]);

  const handleNext = useCallback(() => {
    onNavigate((currentIndex + 1) % images.length);
  }, [currentIndex, images.length, onNavigate]);

  // Keyboard navigation & body scroll locking
  useEffect(() => {
    if (!isOpen) return;

    // Lock body scroll
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft') {
        handlePrev();
      } else if (e.key === 'ArrowRight') {
        handleNext();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose, handlePrev, handleNext]);

  const handleEnquire = async () => {
    if (!currentItem) return;
    const message = `Hi KLAWS BY K! I'm interested in enquiring about "${currentItem.title}".`;
    await copyAndOpenInstagramDM(message, () => {
      showToast(
        'Enquiry copied to clipboard!',
        'Opening Instagram DM. Please paste and send your message to Kritika!'
      );
    });
  };

  if (!isOpen || !currentItem) return null;

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-8"
        role="dialog"
        aria-modal="true"
        aria-label={`Image viewer for ${currentItem.title}`}
      >
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 bg-[#33272B]/90 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ type: 'spring', damping: 25, stiffness: 240 }}
          className="relative z-10 w-full max-w-4xl max-h-[92vh] bg-[#FFFDFB] rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row border border-[#E9C58D]/30"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close button */}
          <button
            type="button"
            onClick={onClose}
            className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-[#33272B]/80 text-[#FFFDFB] hover:bg-[#33272B] hover:text-[#F3A9B8] flex items-center justify-center transition-colors shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F3A9B8] cursor-pointer"
            aria-label="Close image viewer (Press Escape)"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Left/Main Media Container */}
          <div className="relative flex-1 bg-black/5 min-h-[320px] sm:min-h-[420px] md:min-h-[520px] flex items-center justify-center overflow-hidden">
            {currentItem.image ? (
              <div className="relative w-full h-full min-h-[360px] md:min-h-[500px]">
                <Image
                  src={currentItem.image}
                  alt={currentItem.alt || currentItem.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 60vw"
                  className="object-contain p-2"
                  priority
                />
              </div>
            ) : (
              <div className="w-full h-full p-8 flex items-center justify-center">
                <AspectPlaceholder
                  aspectRatio="square"
                  title={currentItem.title}
                  category={currentItem.category}
                  subtitle={currentItem.description}
                  className="max-w-md h-full"
                />
              </div>
            )}

            {/* Navigation arrows */}
            {images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={handlePrev}
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#FFFDFB]/80 hover:bg-[#FFFDFB] text-[#33272B] flex items-center justify-center shadow-lg transition-transform hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F3A9B8] cursor-pointer"
                  aria-label="Previous image (Left Arrow)"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#FFFDFB]/80 hover:bg-[#FFFDFB] text-[#33272B] flex items-center justify-center shadow-lg transition-transform hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F3A9B8] cursor-pointer"
                  aria-label="Next image (Right Arrow)"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </>
            )}
          </div>

          {/* Right/Info Sidebar */}
          <div className="w-full md:w-80 lg:w-96 p-6 sm:p-8 flex flex-col justify-between bg-[#FFFDFB] border-t md:border-t-0 md:border-l border-[#EBDDE0]">
            <div>
              {/* Category & index */}
              <div className="flex items-center justify-between text-xs text-[#33272B]/60 font-body mb-3">
                {currentItem.category && (
                  <span className="uppercase tracking-widest font-semibold text-[#F3A9B8]">
                    {currentItem.category}
                  </span>
                )}
                <span>
                  {currentIndex + 1} of {images.length}
                </span>
              </div>

              {/* Title */}
              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#33272B] leading-snug">
                {currentItem.title}
              </h3>

              {/* Description */}
              {currentItem.description && (
                <p className="mt-4 text-sm text-[#33272B]/80 leading-relaxed font-body">
                  {currentItem.description}
                </p>
              )}

              {/* Tags */}
              {currentItem.tags && currentItem.tags.length > 0 && (
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {currentItem.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[11px] px-2.5 py-1 rounded-full bg-[#EBDDE0]/40 text-[#33272B]/70 font-body"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Bottom Actions */}
            <div className="mt-8 pt-6 border-t border-[#EBDDE0] flex flex-col gap-3">
              <button
                type="button"
                onClick={handleEnquire}
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-xs font-semibold uppercase tracking-wider bg-[#33272B] text-[#FFFDFB] hover:bg-[#F3A9B8] hover:text-[#33272B] transition-colors shadow-sm cursor-pointer"
              >
                <InstagramIcon className="w-4 h-4 text-[#E9C58D]" />
                <span>Enquire About Design</span>
              </button>
              <p className="text-[11px] text-[#33272B]/60 text-center leading-normal">
                Copies enquiry text &amp; opens Instagram DM. Paste to chat with Kritika!
              </p>

              <div className="flex items-center justify-between text-[11px] text-[#33272B]/50 px-1 pt-1">
                <span>100% Studio Work</span>
                <span className="flex items-center gap-1 text-[#E9C58D]">
                  <Sparkles className="w-3 h-3" />
                  <span>KLAWS BY K</span>
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
