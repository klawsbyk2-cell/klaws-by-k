'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { X, Sparkles, MapPin } from 'lucide-react';
import InstagramIcon from '@/components/ui/InstagramIcon';
import { motion, AnimatePresence } from 'framer-motion';
import { useToast } from '@/context/ToastContext';
import { copyAndOpenInstagramDM } from '@/lib/utils';

interface NavLink {
  name: string;
  href: string;
}

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  navLinks: NavLink[];
  currentPath: string;
}

export default function MobileMenu({
  isOpen,
  onClose,
  navLinks,
  currentPath,
}: MobileMenuProps) {
  const { showToast } = useToast();

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  // Handle escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const handleInstagramClick = async (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const message = "Hi Kritika! I'm browsing the KLAWS BY K website and would love to enquire about your nail designs.";
    onClose();
    await copyAndOpenInstagramDM(message, () => {
      showToast(
        'Enquiry message copied to clipboard!',
        'Opening Instagram DM with Kritika. Please paste and send your message!'
      );
    });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex md:hidden" role="dialog" aria-modal="true" aria-label="Mobile Navigation">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#33272B]/60 backdrop-blur-sm"
          />

          {/* Slide-out Menu Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 220 }}
            className="relative ml-auto w-full max-w-xs h-full bg-[#FFFDFB] shadow-2xl flex flex-col justify-between p-6 overflow-y-auto border-l border-[#EBDDE0]"
          >
            {/* Top Bar inside Drawer */}
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-[#EBDDE0]">
                <div className="flex items-center gap-3">
                  <div className="relative w-12 h-12 rounded-xl overflow-hidden border border-[#E9C58D]/40 bg-white p-0.5 shrink-0">
                    <Image
                      src="/images/logo/logo.jpg"
                      alt="KLAWS BY K Logo"
                      fill
                      sizes="48px"
                      className="object-contain"
                    />
                  </div>
                  <div>
                    <span className="font-display text-lg font-semibold text-[#33272B] tracking-[0.12em] block leading-none">
                      KLAWS BY K
                    </span>
                    <p className="text-[9px] text-[#33272B]/75 uppercase tracking-[0.22em] font-medium mt-1">
                      BY KRITIKA · NAIL STUDIO
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  className="p-2 rounded-full text-[#33272B] hover:bg-[#EBDDE0]/50 transition-colors"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Navigation Links */}
              <nav className="flex flex-col gap-2 py-6" aria-label="Mobile Menu Links">
                {navLinks.map((link) => {
                  const isActive = currentPath === link.href;
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={onClose}
                      className={`text-base font-semibold py-3 px-4 rounded-xl transition-all ${
                        isActive
                          ? 'bg-[#EBDDE0]/50 text-[#33272B] font-bold'
                          : 'text-[#33272B]/80 hover:bg-[#EBDDE0]/20 hover:text-[#33272B]'
                      }`}
                    >
                      {link.name}
                    </Link>
                  );
                })}
              </nav>
            </div>

            {/* Bottom Section */}
            <div className="pt-6 border-t border-[#EBDDE0] space-y-4">
              <div className="flex items-center gap-2 text-xs text-[#33272B]/70 font-body">
                <MapPin className="w-4 h-4 text-[#F3A9B8]" />
                <span>Ulhasnagar &amp; Kalyan, Maharashtra</span>
              </div>

              <a
                href="https://ig.me/m/klawsby.k.26"
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleInstagramClick}
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-4 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#33272B] text-[#FFFDFB] hover:bg-[#F3A9B8] hover:text-[#33272B] transition-colors shadow-sm"
              >
                <InstagramIcon className="w-4 h-4 text-[#E9C58D]" />
                <span>Enquire via Instagram DM</span>
              </a>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
