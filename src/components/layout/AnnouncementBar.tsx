'use client';

import React from 'react';
import { Sparkles } from 'lucide-react';
import { useToast } from '@/context/ToastContext';
import { copyAndOpenInstagramDM } from '@/lib/utils';

export default function AnnouncementBar() {
  const { showToast } = useToast();

  const handleEnquireClick = async (e: React.MouseEvent) => {
    e.preventDefault();
    const message = "Hi KLAWS BY K! I'm reaching out from your website to enquire about custom press-ons & studio appointments.";
    await copyAndOpenInstagramDM(message, () => {
      showToast(
        'Enquiry copied to clipboard!',
        'Opening Instagram DM. Please paste and send your message to Kritika!'
      );
    });
  };

  return (
    <aside aria-label="Announcement" className="bg-[#33272B] text-[#FFFDFB] py-2 px-4 text-xs font-body tracking-wider transition-colors border-b border-[#E9C58D]/20">
      <div className="max-w-7xl mx-auto flex items-center justify-center gap-2 text-center flex-wrap">
        <Sparkles className="w-3.5 h-3.5 text-[#E9C58D] shrink-0" />
        <span className="text-[#EBDDE0]">
          Custom Press-On Nails &amp; In-Studio Appointments in Ulhasnagar / Kalyan
        </span>
        <span className="hidden sm:inline text-[#E9C58D]">•</span>
        <button
          type="button"
          onClick={handleEnquireClick}
          className="text-[#F3A9B8] hover:text-[#FFFDFB] underline underline-offset-2 transition-colors font-medium cursor-pointer"
        >
          DM on Instagram to Enquire
        </button>
      </div>
    </aside>
  );
}
