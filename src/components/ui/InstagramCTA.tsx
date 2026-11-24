'use client';

import React from 'react';
import { Sparkles, Copy, ExternalLink } from 'lucide-react';
import InstagramIcon from '@/components/ui/InstagramIcon';
import { useToast } from '@/context/ToastContext';
import { copyEnquiryToClipboard, copyAndOpenInstagramDM, INSTAGRAM_HANDLE } from '@/lib/utils';

interface InstagramCTAProps {
  title?: string;
  tagline?: string;
  description?: string;
  customEnquiry?: string;
  className?: string;
}

export default function InstagramCTA({
  title = 'Your next obsession begins here.',
  tagline = 'Classy, glossy and always on point.',
  description = 'Every set is handcrafted by Kritika with precision. Send your dream nail reference, discuss custom press-on sizing, or secure an in-studio appointment slot.',
  customEnquiry = "Hi KLAWS BY K! I'm interested in ordering a custom press-on set or booking an appointment.",
  className = '',
}: InstagramCTAProps) {
  const { showToast } = useToast();

  const handleCopyAndOpen = async () => {
    await copyAndOpenInstagramDM(customEnquiry, () => {
      showToast(
        'Enquiry text copied to clipboard!',
        'Opening Instagram DM. Please paste and send your message to Kritika!'
      );
    });
  };

  const handleCopyOnly = async () => {
    await copyEnquiryToClipboard(customEnquiry);
    showToast(
      'Message template copied!',
      'You can now paste it into Instagram DM whenever you are ready.'
    );
  };

  return (
    <section
      className={`relative overflow-hidden rounded-3xl bg-[#33272B] text-[#FFFDFB] p-8 sm:p-12 md:p-16 border border-[#E9C58D]/30 shadow-xl ${className}`}
      aria-label="Instagram Enquiry Section"
    >
      {/* Decorative background aura */}
      <div className="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-[#F3A9B8]/15 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-[#E9C58D]/15 blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-3xl mx-auto text-center flex flex-col items-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFFDFB]/10 border border-[#E9C58D]/30 text-xs font-semibold uppercase tracking-[0.2em] text-[#E9C58D] mb-6">
          <Sparkles className="w-3.5 h-3.5" />
          <span>{tagline}</span>
        </div>

        <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-[#FFFDFB] leading-tight">
          {title}
        </h2>

        <p className="mt-5 text-sm sm:text-base md:text-lg text-[#EBDDE0]/90 max-w-xl leading-relaxed font-body">
          {description}
        </p>

        {/* Pre-formatted message preview container */}
        <div className="mt-8 w-full max-w-lg bg-[#FFFDFB]/5 border border-[#FFFDFB]/10 rounded-2xl p-4 text-left">
          <div className="flex items-center justify-between text-xs text-[#E9C58D] mb-2 font-medium">
            <span>Pre-formatted Enquiry Template:</span>
            <button
              type="button"
              onClick={handleCopyOnly}
              className="inline-flex items-center gap-1 hover:text-[#FFFDFB] transition-colors"
              title="Copy template to clipboard"
            >
              <Copy className="w-3 h-3" />
              <span>Copy</span>
            </button>
          </div>
          <p className="text-xs text-[#EBDDE0]/80 italic font-mono bg-black/20 p-2.5 rounded-lg border border-white/5">
            &ldquo;{customEnquiry}&rdquo;
          </p>
        </div>

        {/* Action Button */}
        <div className="mt-8 flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
          <button
            type="button"
            onClick={handleCopyAndOpen}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full text-sm font-semibold tracking-wider uppercase bg-[#F3A9B8] text-[#33272B] hover:bg-[#FFFDFB] transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
          >
            <InstagramIcon className="w-4 h-4 text-[#33272B]" />
            <span>Copy &amp; Message on Instagram</span>
            <ExternalLink className="w-3.5 h-3.5 opacity-70" />
          </button>
        </div>

        <p className="mt-4 text-xs text-[#EBDDE0]/70 max-w-md">
          Direct messaging with Kritika ({INSTAGRAM_HANDLE}) is our primary booking channel. Clicking will copy the text and open Instagram chat—just paste and send!
        </p>
      </div>
    </section>
  );
}
