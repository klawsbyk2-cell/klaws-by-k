'use client';

import React from 'react';
import Image from 'next/image';
import NextLink from 'next/link';
import { Sparkles, ArrowRight } from 'lucide-react';
import InstagramIcon from '@/components/ui/InstagramIcon';
import { motion } from 'framer-motion';
import { useToast } from '@/context/ToastContext';
import { copyAndOpenInstagramDM } from '@/lib/utils';

export default function HeroSection() {
  const { showToast } = useToast();

  const handleInstagramConnect = async () => {
    const message = "Hi Kritika! I'm reaching out from your website and would love to explore custom nails with you.";
    await copyAndOpenInstagramDM(message, () => {
      showToast(
        'Enquiry message copied to clipboard!',
        'Opening Instagram DM. Please paste and send your message to Kritika!'
      );
    });
  };

  return (
    <section className="relative overflow-hidden pt-8 pb-16 md:pt-16 md:pb-24 bg-gradient-to-b from-[#FFFDFB] via-[#FFFDFB] to-[#EBDDE0]/30">
      {/* Subtle background light accents */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-[#F3A9B8]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Text Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="lg:col-span-7 flex flex-col items-start text-left"
          >
            {/* Brand Eyebrow Tag */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EBDDE0]/50 border border-[#E9C58D]/40 text-xs font-semibold uppercase tracking-[0.2em] text-[#33272B] mb-6">
              <Sparkles className="w-3.5 h-3.5 text-[#E9C58D]" />
              <span>KLAWS BY K • Nail Studio</span>
            </div>

            {/* Main Editorial Heading */}
            <h1 className="font-display text-4xl sm:text-6xl md:text-7xl font-semibold text-[#33272B] tracking-tight leading-[1.08]">
              Your next <br />
              <span className="italic font-normal text-[#F3A9B8]">obsession.</span>
            </h1>

            {/* Supporting Text */}
            <p className="mt-6 text-lg sm:text-xl text-[#33272B]/80 max-w-xl font-body leading-relaxed">
              Nail artistry that speaks your style. Handcrafted bespoke press-ons and physical studio appointments in Ulhasnagar &amp; Kalyan, Maharashtra.
            </p>

            {/* Micro value badges */}
            <div className="mt-6 flex flex-wrap gap-4 text-xs font-medium text-[#33272B]/70">
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#F3A9B8]" />
                100% Real Studio Work
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#E9C58D]" />
                Custom Fitted Press-Ons
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#33272B]" />
                Handcrafted by Kritika
              </span>
            </div>

            {/* Dual CTAs */}
            <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto">
              <NextLink
                href="/gallery"
                className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#33272B] text-[#FFFDFB] hover:bg-[#F3A9B8] hover:text-[#33272B] transition-all duration-300 shadow-md hover:shadow-lg group"
              >
                <span>Explore Our Work</span>
                <ArrowRight className="w-4 h-4 text-[#F3A9B8] group-hover:text-[#33272B] group-hover:translate-x-1 transition-all" />
              </NextLink>

              <button
                type="button"
                onClick={handleInstagramConnect}
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#FFFDFB] text-[#33272B] border border-[#EBDDE0] hover:border-[#F3A9B8] hover:text-[#F3A9B8] transition-all duration-300 shadow-xs hover:shadow-sm cursor-pointer"
              >
                <InstagramIcon className="w-4 h-4 text-[#E9C58D]" />
                <span>Connect on Instagram</span>
              </button>
            </div>
          </motion.div>

          {/* Right Hero Image Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.15, ease: 'easeOut' }}
            className="lg:col-span-5 relative"
          >
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="relative aspect-[4/5] rounded-3xl overflow-hidden border border-[#E9C58D]/40 shadow-2xl bg-white">
                <Image
                  src="/images/hero/hero-cherry-bloom.jpg"
                  alt="Cherry Bloom Aura French Nails by KLAWS BY K"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#33272B]/70 via-transparent to-transparent flex items-end p-6">
                  <div className="text-[#FFFDFB]">
                    <span className="text-[10px] uppercase tracking-widest text-[#E9C58D] font-semibold">
                      Featured Studio Set
                    </span>
                    <p className="font-display text-xl font-medium mt-0.5">
                      Cherry Bloom French Tips
                    </p>
                    <p className="text-[11px] text-[#EBDDE0]/80 mt-0.5">
                      Fine-line florals &amp; crimson aura detailing
                    </p>
                  </div>
                </div>
              </div>

              {/* Floating aesthetic card */}
              <div className="absolute -bottom-6 -left-6 bg-[#FFFDFB] border border-[#EBDDE0] rounded-2xl p-4 shadow-xl hidden sm:flex items-center gap-3 max-w-xs">
                <div className="w-10 h-10 rounded-full bg-[#EBDDE0]/50 flex items-center justify-center text-[#F3A9B8] shrink-0">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#33272B]">
                    100% Real Studio Photography
                  </p>
                  <p className="text-[11px] text-[#33272B]/70 font-body">
                    Handcrafted sets by Kritika
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
