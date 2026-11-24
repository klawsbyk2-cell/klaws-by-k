'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, Sparkles } from 'lucide-react';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  linkHref?: string;
  linkLabel?: string;
  className?: string;
}

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
  linkHref,
  linkLabel,
  className = '',
}: SectionHeadingProps) {
  const isCenter = align === 'center';

  return (
    <div
      className={`mb-12 md:mb-16 ${
        isCenter ? 'text-center mx-auto max-w-2xl' : 'max-w-2xl'
      } ${className}`}
    >
      {eyebrow && (
        <div
          className={`inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.25em] text-[#33272B]/70 mb-3 ${
            isCenter ? 'justify-center' : ''
          }`}
        >
          <Sparkles className="w-3.5 h-3.5 text-[#E9C58D]" />
          <span>{eyebrow}</span>
        </div>
      )}

      <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-[#33272B] leading-[1.15]">
        {title}
      </h2>

      {description && (
        <p className="mt-4 text-base md:text-lg text-[#33272B]/75 leading-relaxed font-body">
          {description}
        </p>
      )}

      {linkHref && linkLabel && (
        <div className={`mt-5 ${isCenter ? 'flex justify-center' : ''}`}>
          <Link
            href={linkHref}
            className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-[#33272B] hover:text-[#F3A9B8] transition-colors group"
          >
            <span>{linkLabel}</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1 text-[#F3A9B8]" />
          </Link>
        </div>
      )}
    </div>
  );
}
