'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Sparkles, Check } from 'lucide-react';
import { motion } from 'framer-motion';

interface CategoryCardProps {
  title: string;
  subtitle: string;
  description: string;
  image: string;
  highlights: string[];
  ctaLabel: string;
  ctaHref: string;
  badge: string;
  delay?: number;
}

export default function CategoryCard({
  title,
  subtitle,
  description,
  image,
  highlights,
  ctaLabel,
  ctaHref,
  badge,
  delay = 0,
}: CategoryCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
      className="group relative rounded-3xl bg-[#FFFDFB] border border-[#EBDDE0] hover:border-[#E9C58D] overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
    >
      <div>
        {/* Top Image Banner */}
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EBDDE0]/30">
          <Image
            src={image}
            alt={title}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover transform group-hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute top-4 left-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFFDFB]/90 backdrop-blur-xs text-[10px] font-semibold uppercase tracking-widest text-[#33272B] border border-[#E9C58D]/40 shadow-xs">
              <Sparkles className="w-3 h-3 text-[#E9C58D]" />
              <span>{badge}</span>
            </span>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F3A9B8]">
            {subtitle}
          </p>
          <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#33272B] mt-1.5 leading-snug">
            {title}
          </h3>
          <p className="mt-3 text-sm text-[#33272B]/75 leading-relaxed font-body">
            {description}
          </p>

          {/* Highlights List */}
          <ul className="mt-5 space-y-2">
            {highlights.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2.5 text-xs text-[#33272B]/80 font-body">
                <div className="w-4 h-4 rounded-full bg-[#EBDDE0]/50 text-[#33272B] flex items-center justify-center shrink-0 mt-0.5">
                  <Check className="w-2.5 h-2.5" />
                </div>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Card Footer Link */}
      <div className="p-6 sm:px-8 sm:pb-8 pt-0">
        <Link
          href={ctaHref}
          className="w-full inline-flex items-center justify-between px-6 py-3.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#33272B] text-[#FFFDFB] group-hover:bg-[#F3A9B8] group-hover:text-[#33272B] transition-colors shadow-xs"
        >
          <span>{ctaLabel}</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    </motion.div>
  );
}
