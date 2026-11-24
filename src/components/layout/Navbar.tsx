'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Menu, Sparkles } from 'lucide-react';
import InstagramIcon from '@/components/ui/InstagramIcon';
import MobileMenu from './MobileMenu';
import { useToast } from '@/context/ToastContext';
import { copyAndOpenInstagramDM } from '@/lib/utils';

const NAV_LINKS = [
  { name: 'Home', href: '/' },
  { name: 'Collections', href: '/collections' },
  { name: 'Services', href: '/services' },
  { name: 'Gallery', href: '/gallery' },
  { name: 'About', href: '/about' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { showToast } = useToast();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleInstagramClick = async (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const message = "Hi Kritika! I'm browsing the KLAWS BY K website and would love to enquire about your nail designs.";
    await copyAndOpenInstagramDM(message, () => {
      showToast(
        'Enquiry message copied to clipboard!',
        'Opening Instagram DM with Kritika. Please paste and send your message!'
      );
    });
  };

  return (
    <>
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#FFFDFB]/95 backdrop-blur-md shadow-sm border-b border-[#EBDDE0]'
            : 'bg-[#FFFDFB] border-b border-[#EBDDE0]/50'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20 sm:h-22">
            {/* Brand Logo & Balanced Wordmark Lockup */}
            <Link
              href="/"
              className="flex items-center gap-3 sm:gap-3.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F3A9B8] rounded-xl p-1"
              aria-label="KLAWS BY K Homepage"
            >
              <div className="relative w-12 h-12 sm:w-14 sm:h-14 rounded-2xl overflow-hidden border border-[#E9C58D]/45 shadow-xs transition-all duration-300 group-hover:scale-105 group-hover:border-[#F3A9B8] bg-white p-1 shrink-0">
                <Image
                  src="/images/logo/logo.jpg"
                  alt="KLAWS BY K Official Logo"
                  fill
                  sizes="56px"
                  className="object-contain"
                  priority
                />
              </div>
              <div className="flex flex-col justify-center">
                <span className="font-display text-xl sm:text-2xl font-semibold tracking-[0.12em] text-[#33272B] group-hover:text-[#F3A9B8] transition-colors leading-none">
                  KLAWS BY K
                </span>
                <span className="text-[9px] sm:text-[10px] uppercase tracking-[0.24em] text-[#33272B]/75 font-body font-medium mt-1">
                  BY KRITIKA · NAIL STUDIO
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-8" aria-label="Main Navigation">
              {NAV_LINKS.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`relative text-xs lg:text-sm font-semibold tracking-widest uppercase transition-colors py-1 ${
                      isActive
                        ? 'text-[#33272B] font-bold'
                        : 'text-[#33272B]/75 hover:text-[#F3A9B8]'
                    }`}
                  >
                    {link.name}
                    {isActive && (
                      <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#F3A9B8] rounded-full" />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Right Action: Direct Instagram DM CTA */}
            <div className="hidden md:flex items-center gap-4">
              <a
                href="https://ig.me/m/klawsby.k.26"
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleInstagramClick}
                className="group relative inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#33272B] text-[#FFFDFB] hover:bg-[#F3A9B8] hover:text-[#33272B] transition-all duration-300 shadow-sm hover:shadow-md cursor-pointer"
              >
                <InstagramIcon className="w-4 h-4 text-[#E9C58D] group-hover:text-[#33272B] transition-colors" />
                <span>Enquire on IG</span>
                <Sparkles className="w-3 h-3 text-[#E9C58D] opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>
            </div>

            {/* Mobile Actions */}
            <div className="flex md:hidden items-center gap-2.5">
              <a
                href="https://ig.me/m/klawsby.k.26"
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleInstagramClick}
                className="p-2 text-[#33272B] hover:text-[#F3A9B8] transition-colors rounded-full bg-[#EBDDE0]/50"
                aria-label="Direct message on Instagram"
              >
                <InstagramIcon className="w-5 h-5" />
              </a>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                className="p-2 text-[#33272B] hover:text-[#F3A9B8] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F3A9B8] rounded-lg"
                aria-label="Open mobile navigation menu"
              >
                <Menu className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <MobileMenu
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        navLinks={NAV_LINKS}
        currentPath={pathname}
      />
    </>
  );
}
