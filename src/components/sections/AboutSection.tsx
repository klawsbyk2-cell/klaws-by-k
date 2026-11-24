'use client';

import React from 'react';
import Image from 'next/image';
import { Sparkles, Heart, ShieldCheck, Palette, MapPin } from 'lucide-react';
import InstagramIcon from '@/components/ui/InstagramIcon';
import { useToast } from '@/context/ToastContext';
import { copyAndOpenInstagramDM } from '@/lib/utils';

export default function AboutSection() {
  const { showToast } = useToast();

  const values = [
    {
      icon: Palette,
      title: 'Artistic Precision',
      description: 'Every stroke, jewel, and embellishment is applied by hand by Kritika. No shortcuts, mass-printed stickers, or compromised finishes.',
    },
    {
      icon: ShieldCheck,
      title: 'Salon-Grade Durability',
      description: 'Built with multi-layer salon gels and structured apex balancing for longevity whether worn as press-ons or physical overlays.',
    },
    {
      icon: Heart,
      title: 'Made for You',
      description: 'From natural almond shapes to dramatic coffins, Kritika customizes sizing, lengths, and motifs to match your aesthetic.',
    },
  ];

  const handleArtistConnect = async () => {
    const message = "Hi Kritika! I saw your feature on the KLAWS BY K website and would love to consult about a custom set / appointment.";
    await copyAndOpenInstagramDM(message, () => {
      showToast(
        'Enquiry message copied to clipboard!',
        'Opening Instagram DM. Please paste and send your message to Kritika!'
      );
    });
  };

  return (
    <section className="py-16 md:py-24 bg-[#FFFDFB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Brand Story & Philosophy */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#33272B]/70 mb-4">
              <Sparkles className="w-3.5 h-3.5 text-[#E9C58D]" />
              <span>The Artist Behind The Brand</span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold text-[#33272B] tracking-tight leading-[1.15]">
              Classy, glossy and <br />
              <span className="italic font-normal text-[#F3A9B8]">always on point.</span>
            </h2>

            <p className="mt-6 text-base sm:text-lg text-[#33272B]/80 font-body leading-relaxed">
              <strong>KLAWS BY K</strong> was founded by <strong>Kritika</strong> on a singular passion: elevating nail care from a routine appointment into personal wearable art. We believe your nails are the ultimate accessory—an extension of your mood, elegance, and unique style.
            </p>

            <p className="mt-4 text-sm sm:text-base text-[#33272B]/70 font-body leading-relaxed">
              Based in <strong>Ulhasnagar / Kalyan, Maharashtra</strong>, Kritika specializes in bespoke custom press-on sets shipped directly to your door across India, alongside dedicated in-studio physical nail appointments. Whether you crave minimalist milky ombré or show-stopping celestial aura art, each piece is handcrafted personally to become your next obsession.
            </p>

            {/* Location Pill */}
            <div className="mt-6 inline-flex items-center gap-2 p-3 rounded-2xl bg-[#EBDDE0]/40 border border-[#EBDDE0] text-xs text-[#33272B] font-body w-fit">
              <MapPin className="w-4 h-4 text-[#F3A9B8]" />
              <span>Studio appointments based in <strong>Ulhasnagar &amp; Kalyan</strong>, Maharashtra</span>
            </div>

            {/* Three Pillar Cards */}
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-6">
              {values.map((v, i) => {
                const Icon = v.icon;
                return (
                  <div
                    key={i}
                    className="p-5 rounded-2xl bg-[#FFFDFB] border border-[#EBDDE0] shadow-xs flex flex-col"
                  >
                    <div className="w-9 h-9 rounded-full bg-[#EBDDE0]/50 text-[#33272B] flex items-center justify-center mb-3">
                      <Icon className="w-4 h-4 text-[#F3A9B8]" />
                    </div>
                    <h3 className="font-display text-lg font-semibold text-[#33272B]">
                      {v.title}
                    </h3>
                    <p className="mt-1.5 text-xs text-[#33272B]/70 leading-relaxed font-body">
                      {v.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Genuine Artist Photograph */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="relative aspect-[4/5] rounded-3xl overflow-hidden border border-[#E9C58D]/40 shadow-2xl bg-white">
                <Image
                  src="/images/founder/founder-kritika.jpg"
                  alt="Kritika — Founder & Nail Artist of KLAWS BY K"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#33272B]/85 via-transparent to-transparent flex flex-col justify-end p-8 text-[#FFFDFB]">
                  <p className="text-xs uppercase tracking-widest text-[#E9C58D] font-semibold flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Meet the Artist</span>
                  </p>
                  <h3 className="font-display text-2xl font-semibold mt-1">
                    Kritika
                  </h3>
                  <p className="text-xs text-[#EBDDE0]/90 mt-1 font-body leading-relaxed">
                    Founder &amp; Artist • Custom Press-Ons &amp; In-Studio Appointments in Ulhasnagar &amp; Kalyan.
                  </p>
                  <div className="mt-4">
                    <button
                      type="button"
                      onClick={handleArtistConnect}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#FFFDFB] text-[#33272B] hover:bg-[#F3A9B8] transition-colors shadow-sm cursor-pointer"
                    >
                      <InstagramIcon className="w-3.5 h-3.5 text-[#E9C58D]" />
                      <span>Message Kritika</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
