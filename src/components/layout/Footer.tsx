'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { MapPin, Sparkles, Heart } from 'lucide-react';
import InstagramIcon from '@/components/ui/InstagramIcon';
import { useToast } from '@/context/ToastContext';
import { copyAndOpenInstagramDM } from '@/lib/utils';

export default function Footer() {
  const { showToast } = useToast();

  const handleInstagramClick = async (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const message = "Hi Kritika! I'd love to enquire about your nail artistry and custom press-on sets.";
    await copyAndOpenInstagramDM(message, () => {
      showToast(
        'Enquiry message copied to clipboard!',
        'Opening Instagram DM with Kritika. Please paste and send your message!'
      );
    });
  };

  return (
    <footer className="bg-[#33272B] text-[#FFFDFB] pt-16 pb-12 border-t border-[#E9C58D]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-[#FFFDFB]/10">
          {/* Col 1: Official Logo & Brand Info */}
          <div className="md:col-span-1 flex flex-col gap-4">
            <Link href="/" className="flex items-center gap-3.5 group">
              <div className="relative w-14 h-14 rounded-2xl overflow-hidden border border-[#E9C58D]/50 bg-white p-1 shadow-sm transition-transform duration-300 group-hover:scale-105 shrink-0">
                <Image
                  src="/images/logo/logo.jpg"
                  alt="KLAWS BY K Official Logo"
                  fill
                  sizes="56px"
                  className="object-contain"
                />
              </div>
              <div className="flex flex-col justify-center">
                <span className="font-display text-xl sm:text-2xl font-semibold tracking-[0.12em] text-[#FFFDFB] group-hover:text-[#F3A9B8] transition-colors leading-none">
                  KLAWS BY K
                </span>
                <span className="text-[10px] uppercase tracking-[0.24em] text-[#E9C58D] font-body font-medium mt-1">
                  BY KRITIKA · NAIL STUDIO
                </span>
              </div>
            </Link>
            <p className="font-display italic text-lg text-[#F3A9B8]">
              Your next obsession.
            </p>
            <p className="text-xs text-[#EBDDE0]/80 leading-relaxed font-body">
              Classy, glossy and always on point. Handcrafted custom press-on nails and bespoke studio appointments tailored to your aesthetic.
            </p>
          </div>

          {/* Col 2: Navigation Links */}
          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] font-semibold text-[#E9C58D] mb-4">
              Explore
            </h4>
            <ul className="space-y-2.5 text-sm text-[#EBDDE0]/80 font-body">
              <li>
                <Link href="/" className="hover:text-[#F3A9B8] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/collections" className="hover:text-[#F3A9B8] transition-colors">
                  Custom Press-Ons
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-[#F3A9B8] transition-colors">
                  Nail Services &amp; Appointments
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-[#F3A9B8] transition-colors">
                  Nail Art Gallery
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#F3A9B8] transition-colors">
                  Meet the Founder
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Studio Location & Offerings */}
          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] font-semibold text-[#E9C58D] mb-4">
              Studio &amp; Location
            </h4>
            <div className="space-y-3 text-xs text-[#EBDDE0]/80 font-body leading-relaxed">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#F3A9B8] shrink-0 mt-0.5" />
                <span>
                  Private nail studio based in <strong>Ulhasnagar &amp; Kalyan</strong>, Maharashtra, India.
                </span>
              </div>
              <div className="flex items-start gap-2">
                <Sparkles className="w-4 h-4 text-[#E9C58D] shrink-0 mt-0.5" />
                <span>
                  Physical appointments scheduled by advance consultation.
                </span>
              </div>
              <div className="flex items-start gap-2">
                <Heart className="w-4 h-4 text-[#F3A9B8] shrink-0 mt-0.5" />
                <span>
                  Custom press-on nails shipped across Maharashtra and India.
                </span>
              </div>
            </div>
          </div>

          {/* Col 4: Instagram Consultation CTA */}
          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] font-semibold text-[#E9C58D] mb-4">
              Client Enquiries
            </h4>
            <p className="text-xs text-[#EBDDE0]/80 font-body leading-relaxed mb-4">
              All bookings, custom sizing questions, and design consultations are handled directly via Instagram DM.
            </p>
            <a
              href="https://ig.me/m/klawsby.k.26"
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleInstagramClick}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#F3A9B8] text-[#33272B] hover:bg-[#FFFDFB] transition-colors shadow-sm"
            >
              <InstagramIcon className="w-4 h-4 text-[#33272B]" />
              <span>DM @klawsby.k.26</span>
            </a>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Authenticity Notice */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#EBDDE0]/60 font-body">
          <p>&copy; {new Date().getFullYear()} KLAWS BY K. Handcrafted by Kritika. All rights reserved.</p>
          <p className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#E9C58D]" />
            <span>100% Genuine Studio Photography • Ulhasnagar &amp; Kalyan, Maharashtra</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
