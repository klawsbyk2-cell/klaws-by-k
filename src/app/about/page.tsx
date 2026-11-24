'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import SectionHeading from '@/components/ui/SectionHeading';
import InstagramCTA from '@/components/ui/InstagramCTA';
import { Sparkles, MapPin, Feather, HeartHandshake, Eye, Award, CheckCircle2, Heart } from 'lucide-react';
import InstagramIcon from '@/components/ui/InstagramIcon';
import { copyAndOpenInstagramDM, INSTAGRAM_HANDLE } from '@/lib/utils';
import { useToast } from '@/context/ToastContext';

export default function AboutPage() {
  const { showToast } = useToast();
  const [founderImgError, setFounderImgError] = useState(false);

  const brandPillars = [
    {
      icon: Feather,
      title: 'Feminine & Expressive',
      description: 'Artistry that celebrates personal expression, from delicate coquette bows and romantic pearls to bold celestial stars and chrome aura gradients.',
    },
    {
      icon: Eye,
      title: 'Obsessive Detail',
      description: 'Every nail is individually sculpted and inspected for structural apex balance, pristine cuticle edges, and precision hand-painted line work.',
    },
    {
      icon: Award,
      title: 'Salon-Grade Durability',
      description: 'Crafted exclusively with professional salon gel systems. Never mass-manufactured, factory-printed, or using low-grade plastics.',
    },
    {
      icon: HeartHandshake,
      title: 'Approachable Luxury',
      description: 'Warm, collaborative 1-on-1 consultations directly with Kritika via Instagram DM. Getting your dream nails should always be a personal, joyful experience.',
    },
  ];

  const handleFounderEnquiry = async () => {
    const message = "Hi Kritika! I read your story on the KLAWS BY K website and would love to enquire about a custom set / appointment.";
    await copyAndOpenInstagramDM(message, () => {
      showToast(
        'Enquiry copied to clipboard!',
        'Opening Instagram DM. Please paste and send your message to Kritika!'
      );
    });
  };

  return (
    <div className="py-12 md:py-20 flex flex-col gap-16 md:gap-24">
      {/* 1. MEET THE FOUNDER — KRITIKA */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Founder Portrait Slot / Editorial Card */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="relative w-full max-w-md aspect-[4/5] rounded-3xl overflow-hidden border border-[#E9C58D]/40 shadow-2xl bg-[#FFFDFB] flex flex-col items-center justify-between p-8 text-center">
              {!founderImgError ? (
                <>
                  <Image
                    src="/images/founder/founder-kritika.jpg"
                    alt="Kritika — Founder & Owner of KLAWS BY K"
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover"
                    onError={() => setFounderImgError(true)}
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#33272B]/85 via-transparent to-transparent flex flex-col justify-end p-8 text-[#FFFDFB] text-left">
                    <span className="text-[10px] uppercase tracking-widest text-[#E9C58D] font-semibold">
                      Founder &amp; Owner
                    </span>
                    <h3 className="font-display text-3xl font-semibold mt-1">
                      Kritika
                    </h3>
                    <p className="text-xs text-[#EBDDE0]/90 mt-1 font-body">
                      Nail Artist &amp; Visionary • KLAWS BY K
                    </p>
                  </div>
                </>
              ) : (
                /* Editorial Branded Placeholder Container matching brand aesthetic */
                <div className="relative w-full h-full flex flex-col items-center justify-between py-6 px-4">
                  {/* Subtle decorative background aura */}
                  <div className="absolute top-0 right-0 w-48 h-48 rounded-full bg-[#F3A9B8]/20 blur-2xl pointer-events-none" />
                  <div className="absolute bottom-0 left-0 w-48 h-48 rounded-full bg-[#E9C58D]/20 blur-2xl pointer-events-none" />

                  {/* Top Badge */}
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EBDDE0]/50 border border-[#E9C58D]/40 text-[10px] uppercase tracking-[0.2em] text-[#33272B] font-semibold">
                    <Sparkles className="w-3 h-3 text-[#E9C58D]" />
                    <span>Founder Spotlight</span>
                  </div>

                  {/* Center Monogram & Title */}
                  <div className="flex flex-col items-center my-auto">
                    <div className="relative w-24 h-24 rounded-full bg-white border border-[#E9C58D]/50 flex items-center justify-center mb-4 shadow-md">
                      <span className="font-display text-4xl font-semibold text-[#F3A9B8]">
                        K
                      </span>
                    </div>

                    <h3 className="font-display text-3xl font-semibold text-[#33272B]">
                      Kritika
                    </h3>

                    <p className="text-xs uppercase tracking-widest text-[#E9C58D] font-semibold mt-1">
                      Founder &amp; Owner
                    </p>

                    <p className="text-xs text-[#33272B]/75 mt-3 max-w-[240px] leading-relaxed font-body">
                      Bespoke Press-On Specialist &amp; Studio Nail Artist
                    </p>

                    <div className="mt-4 flex items-center gap-1.5 text-[11px] text-[#33272B]/60">
                      <MapPin className="w-3.5 h-3.5 text-[#F3A9B8]" />
                      <span>Ulhasnagar &amp; Kalyan, Maharashtra</span>
                    </div>
                  </div>

                  {/* Bottom Note */}
                  <div className="w-full pt-4 border-t border-[#EBDDE0]/60 flex flex-col items-center gap-1">
                    <span className="text-[10px] text-[#33272B]/50 uppercase tracking-widest font-medium">
                      Artist Portrait Slot • 100% Authentic Brand
                    </span>
                    <span className="text-[10px] text-[#F3A9B8] italic font-body">
                      Zero stock or AI portraits
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Founder Narrative & Introduction */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#F3A9B8] mb-3">
              <Sparkles className="w-3.5 h-3.5 text-[#E9C58D]" />
              <span>Meet the Founder</span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold text-[#33272B] tracking-tight leading-[1.12]">
              A passion that turned into an <br />
              <span className="italic font-normal text-[#F3A9B8]">obsession.</span>
            </h1>

            <p className="mt-6 text-base sm:text-lg text-[#33272B]/85 font-body leading-relaxed">
              <strong>KLAWS BY K</strong> was founded by <strong>Kritika</strong> with a simple mission: to create nails that feel like wearable art. What started as a personal passion for flawless manicures and expressive nail designs quickly grew into a dedicated brand trusted by clients across Maharashtra and India.
            </p>

            <p className="mt-4 text-sm sm:text-base text-[#33272B]/75 font-body leading-relaxed">
              For Kritika, nail art has never been an afterthought—it is a bespoke craft requiring sculptural precision, aesthetic flair, and unwavering dedication to quality. Every single press-on set that leaves her studio is hand-sculpted, painted, and cured personally, ensuring clients receive salon-grade results without compromise.
            </p>

            <div className="mt-8 flex flex-wrap gap-4 items-center">
              <div className="flex items-center gap-3 p-4 rounded-2xl bg-[#EBDDE0]/40 border border-[#EBDDE0] flex-1 min-w-[260px]">
                <MapPin className="w-5 h-5 text-[#F3A9B8] shrink-0" />
                <div className="text-xs sm:text-sm text-[#33272B]">
                  <strong>Studio Base:</strong> Ulhasnagar &amp; Kalyan, Maharashtra, India.
                </div>
              </div>

              <button
                type="button"
                onClick={handleFounderEnquiry}
                className="inline-flex items-center gap-2 px-6 py-4 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#33272B] text-[#FFFDFB] hover:bg-[#F3A9B8] hover:text-[#33272B] transition-all duration-300 shadow-md cursor-pointer shrink-0"
              >
                <InstagramIcon className="w-4 h-4 text-[#E9C58D]" />
                <span>Message Kritika on Instagram</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 2. THE STORY BEHIND KLAWS BY K */}
      <section className="bg-gradient-to-b from-[#FFFDFB] via-[#EBDDE0]/20 to-[#FFFDFB] py-16 md:py-20 border-y border-[#EBDDE0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 flex flex-col justify-center">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#33272B]/70 mb-3">
                <Heart className="w-3.5 h-3.5 text-[#F3A9B8]" />
                <span>The Story Behind The Brand</span>
              </div>

              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#33272B] leading-tight">
                Crafted for Discerning Nails, <br />
                <span className="italic font-normal text-[#F3A9B8]">Delivered to Your Door.</span>
              </h2>

              <p className="mt-6 text-sm sm:text-base text-[#33272B]/80 font-body leading-relaxed">
                Before KLAWS BY K, finding durable, high-fashion press-on nails in India was an endless cycle of flimsy plastic tips and mass-printed stickers that peeled within days. Kritika set out to fundamentally change this.
              </p>

              <p className="mt-4 text-sm sm:text-base text-[#33272B]/75 font-body leading-relaxed">
                By pairing professional-grade salon gel extensions with custom thumb-to-pinky sizing measurements, KLAWS BY K delivers wearable luxury that fits like natural nails and lasts through daily life. At the same time, clients in Ulhasnagar and Kalyan enjoy private, 1-on-1 in-studio sessions dedicated to pristine cuticle care, structured overlays, and avant-garde designs.
              </p>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-[#FFFDFB] border border-[#EBDDE0] shadow-2xs">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#F3A9B8] block mb-1">
                    01 • Custom Press-Ons
                  </span>
                  <p className="text-xs text-[#33272B]/70 font-body leading-relaxed">
                    Individually fitted, reusable up to 5+ times, and shipped with complete prep &amp; application kits across India.
                  </p>
                </div>
                <div className="p-4 rounded-2xl bg-[#FFFDFB] border border-[#EBDDE0] shadow-2xs">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#E9C58D] block mb-1">
                    02 • Physical Studio Work
                  </span>
                  <p className="text-xs text-[#33272B]/70 font-body leading-relaxed">
                    Personalized in-studio appointments in Ulhasnagar &amp; Kalyan with medical-grade sanitation and structured gel care.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-sm aspect-square rounded-3xl overflow-hidden border border-[#E9C58D]/40 p-8 flex flex-col items-center justify-center bg-white shadow-xl">
                <div className="relative w-44 h-44 mb-4">
                  <Image
                    src="/images/logo/logo.jpg"
                    alt="KLAWS BY K Official Logo Artwork"
                    fill
                    sizes="176px"
                    className="object-contain"
                    priority
                  />
                </div>
                <div className="text-center">
                  <p className="font-display italic text-xl text-[#33272B]">
                    &ldquo;Your next obsession.&rdquo;
                  </p>
                  <p className="text-[11px] uppercase tracking-widest text-[#33272B]/60 font-medium mt-1">
                    KLAWS BY K • By Kritika • Ulhasnagar / Kalyan
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. CREATIVE PHILOSOPHY & CORE VALUES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <SectionHeading
          eyebrow="Our Standard"
          title="Creative Philosophy"
          description="Every set reflects hours of patient brushwork, balance, and aesthetic experimentation. Here is what we stand for."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {brandPillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div
                key={idx}
                className="p-6 sm:p-8 rounded-3xl bg-[#FFFDFB] border border-[#EBDDE0] shadow-xs flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-[#EBDDE0]/40 text-[#F3A9B8] flex items-center justify-center mb-5">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h4 className="font-display text-xl font-semibold text-[#33272B]">
                    {pillar.title}
                  </h4>
                  <p className="mt-3 text-xs sm:text-sm text-[#33272B]/75 leading-relaxed font-body">
                    {pillar.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. COMMITMENT TO AUTHENTICITY & REAL PORTFOLIO */}
      <section className="bg-[#EBDDE0]/30 py-16 md:py-24 border-y border-[#EBDDE0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <SectionHeading
            eyebrow="Authenticity Commitment"
            title="100% Real Studio Photography"
            description="We strictly photograph our own sets on real clients and press-on displays. You will never see generic stock photographs or AI-generated nail art on our platform."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 mt-12">
            <div className="relative aspect-[4/5] rounded-3xl overflow-hidden border border-[#EBDDE0] shadow-md bg-white">
              <Image
                src="/images/collections/mauve-bow-shimmer.jpg"
                alt="3D Coquette Bows on Mauve Shimmer by Kritika"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#33272B]/75 via-transparent to-transparent flex items-end p-6 text-[#FFFDFB]">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-[#F3A9B8]">
                    Handcrafted Textures
                  </p>
                  <h4 className="font-display text-lg font-semibold">
                    3D Sculpted Bows &amp; Shimmer
                  </h4>
                  <p className="text-[11px] text-[#EBDDE0]/80 mt-1">
                    Authentic client set by Kritika
                  </p>
                </div>
              </div>
            </div>

            <div className="relative aspect-[4/5] rounded-3xl overflow-hidden border border-[#EBDDE0] shadow-md bg-white">
              <Image
                src="/images/collections/celestial-gold-stars.jpg"
                alt="Celestial Aura & Gold Stars by Kritika"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#33272B]/75 via-transparent to-transparent flex items-end p-6 text-[#FFFDFB]">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-[#E9C58D]">
                    Signature Detailing
                  </p>
                  <h4 className="font-display text-lg font-semibold">
                    Celestial Aura &amp; Starbursts
                  </h4>
                  <p className="text-[11px] text-[#EBDDE0]/80 mt-1">
                    Authentic client set by Kritika
                  </p>
                </div>
              </div>
            </div>

            <div className="relative aspect-[4/5] rounded-3xl overflow-hidden border border-[#EBDDE0] shadow-md bg-white">
              <Image
                src="/images/collections/cherry-bloom-french.jpg"
                alt="Cherry Bloom Aura French by Kritika"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#33272B]/75 via-transparent to-transparent flex items-end p-6 text-[#FFFDFB]">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-[#F3A9B8]">
                    Fine Line Artistry
                  </p>
                  <h4 className="font-display text-lg font-semibold">
                    Cherry Bloom French Tips
                  </h4>
                  <p className="text-[11px] text-[#EBDDE0]/80 mt-1">
                    Authentic client set by Kritika
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. DIRECT INSTAGRAM ENQUIRY CTA */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <InstagramCTA
          title="Connect Directly with Kritika"
          tagline="Your bespoke nail consultation."
          description={`DM ${INSTAGRAM_HANDLE} directly to explore sizing, custom design ideas, or schedule your studio appointment in Ulhasnagar & Kalyan.`}
          customEnquiry="Hi Kritika! I'm reaching out from your website and would love to enquire about getting custom nails crafted by you."
        />
      </div>
    </div>
  );
}
