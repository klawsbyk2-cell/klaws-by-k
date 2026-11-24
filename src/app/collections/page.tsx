'use client';

import React from 'react';
import SectionHeading from '@/components/ui/SectionHeading';
import CollectionGrid from '@/components/sections/CollectionGrid';
import InstagramCTA from '@/components/ui/InstagramCTA';
import { COLLECTIONS_DATA } from '@/data/collections';
import { Sparkles, ShieldCheck, RefreshCw, Ruler, PackageCheck, MessageCircle, Paintbrush } from 'lucide-react';
import { useToast } from '@/context/ToastContext';
import { copyAndOpenInstagramDM } from '@/lib/utils';

export default function CollectionsPage() {
  const { showToast } = useToast();

  const handleSizingEnquiry = async () => {
    const message = "Hi Kritika! I'd love guidance on finding my custom press-on nail sizing or discussing a customized design.";
    await copyAndOpenInstagramDM(message, () => {
      showToast(
        'Enquiry copied to clipboard!',
        'Opening Instagram DM. Please paste and send your message to Kritika!'
      );
    });
  };

  const pressOnFeatures = [
    {
      icon: Ruler,
      title: 'Precision Custom Sizing',
      desc: 'Sized to match your exact nail beds for a seamless, natural fit.',
    },
    {
      icon: Paintbrush,
      title: 'Customized Designs Welcome',
      desc: 'We accept custom reference photos, colorway requests & moodboards.',
    },
    {
      icon: ShieldCheck,
      title: 'Salon Gel Durability',
      desc: 'Crafted with multi-layer salon gels—durable, sturdy, and non-bending.',
    },
    {
      icon: RefreshCw,
      title: 'Reusable Luxury',
      desc: 'Wear with adhesive tabs or glue; safely remove and reuse for multiple events.',
    },
  ];

  return (
    <div className="py-12 md:py-20 flex flex-col gap-16 md:gap-24">
      {/* Page Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <SectionHeading
          eyebrow="Custom Press-On Catalog &amp; Bespoke Orders"
          title="Wearable Luxury, On Demand"
          description="Explore our signature handmade press-on nail collections and customized designs. Each set is individually sculpted, hand-painted, and sized to your natural nails by Kritika. We welcome your own reference photos and bespoke design ideas."
        />

        {/* Feature Highlights Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-16">
          {pressOnFeatures.map((f, i) => {
            const Icon = f.icon;
            return (
              <div
                key={i}
                className="p-5 rounded-2xl bg-[#FFFDFB] border border-[#EBDDE0] shadow-xs flex flex-col"
              >
                <div className="w-8 h-8 rounded-full bg-[#EBDDE0]/50 text-[#F3A9B8] flex items-center justify-center mb-3">
                  <Icon className="w-4 h-4" />
                </div>
                <h4 className="font-display text-base sm:text-lg font-semibold text-[#33272B]">
                  {f.title}
                </h4>
                <p className="text-xs text-[#33272B]/70 mt-1 font-body leading-relaxed">
                  {f.desc}
                </p>
              </div>
            );
          })}
        </div>

        {/* Filterable Collection Grid with Lightbox */}
        <CollectionGrid designs={COLLECTIONS_DATA} />
      </div>

      {/* Sizing & Customized Ordering Guide Note */}
      <section className="bg-[#EBDDE0]/30 py-16 border-y border-[#EBDDE0]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#33272B]/70 mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#E9C58D]" />
            <span>How Customized Orders Work</span>
          </div>
          <h3 className="font-display text-2xl sm:text-3xl md:text-4xl font-semibold text-[#33272B]">
            How to Order Your Custom Sized or Personalized Set
          </h3>
          <p className="mt-4 text-sm sm:text-base text-[#33272B]/80 max-w-2xl mx-auto font-body leading-relaxed">
            We accept both catalog favorites and fully customized designs! Send us your inspiration photos, preferred shape (Almond, Coffin, Square, Oval, Stiletto), and length on Instagram. We guide you through simple coin-sizing or tape measurements before Kritika handcrafts your personalized set.
          </p>
          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={handleSizingEnquiry}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#33272B] text-[#FFFDFB] hover:bg-[#F3A9B8] hover:text-[#33272B] transition-colors shadow-sm cursor-pointer"
            >
              <MessageCircle className="w-4 h-4 text-[#E9C58D]" />
              <span>Ask About Custom Designs &amp; Sizing</span>
            </button>
          </div>
        </div>
      </section>

      {/* Instagram Enquiry CTA */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <InstagramCTA
          title="Have a custom design or reference in mind?"
          tagline="We welcome customized designs."
          description="Send us your inspiration pictures, preferred shape (Almond, Coffin, Square, Oval, Stiletto), and desired length. Kritika crafts unique, customized sets tailored specifically to you."
          customEnquiry="Hi Kritika! I'd like to order a customized press-on set with my own reference design."
        />
      </div>
    </div>
  );
}
