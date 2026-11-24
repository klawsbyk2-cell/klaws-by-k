'use client';

import React from 'react';
import Image from 'next/image';
import SectionHeading from '@/components/ui/SectionHeading';
import InstagramCTA from '@/components/ui/InstagramCTA';
import { SERVICES_DATA, APPOINTMENT_STEPS } from '@/data/services';
import { Sparkles, MapPin, Check, ArrowRight, MessageCircle } from 'lucide-react';
import { useToast } from '@/context/ToastContext';
import { copyAndOpenInstagramDM, INSTAGRAM_HANDLE } from '@/lib/utils';

export default function ServicesPage() {
  const { showToast } = useToast();

  const handleEnquireService = async (serviceTitle: string, defaultMessage: string) => {
    await copyAndOpenInstagramDM(defaultMessage, () => {
      showToast(
        'Service enquiry copied to clipboard!',
        'Opening Instagram DM. Please paste and send your message to Kritika!'
      );
    });
  };

  const handleCheckSlotAvailability = async () => {
    const message = "Hi Kritika! I'd love to check slot availability for an in-studio appointment in Ulhasnagar/Kalyan.";
    await copyAndOpenInstagramDM(message, () => {
      showToast(
        'Slot enquiry copied to clipboard!',
        'Opening Instagram DM. Please paste and send your message to Kritika!'
      );
    });
  };

  return (
    <div className="py-12 md:py-20 flex flex-col gap-16 md:gap-24">
      {/* 1. Services Introduction */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <SectionHeading
          eyebrow="Physical Services &amp; Press-Ons"
          title="Studio Appointments &amp; Bespoke Artistry"
          description="From tailored press-on nail sets to dedicated in-studio physical nail appointments in Ulhasnagar & Kalyan, Maharashtra, discover our specialized nail services."
        />

        {/* Location Banner */}
        <div className="bg-[#FFFDFB] border border-[#E9C58D]/40 rounded-2xl p-6 sm:p-8 shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 mb-16">
          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-full bg-[#EBDDE0]/50 text-[#F3A9B8] flex items-center justify-center shrink-0 mt-0.5">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-display text-xl font-semibold text-[#33272B]">
                Studio Location: Ulhasnagar / Kalyan, Maharashtra
              </h3>
              <p className="text-xs sm:text-sm text-[#33272B]/75 mt-1 font-body">
                In-person services are scheduled by advance appointment with Kritika only. Press-on orders ship across India.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleCheckSlotAvailability}
            className="shrink-0 inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#33272B] text-[#FFFDFB] hover:bg-[#F3A9B8] hover:text-[#33272B] transition-colors shadow-xs cursor-pointer"
          >
            <MessageCircle className="w-4 h-4 text-[#E9C58D]" />
            <span>Check Slot Availability</span>
          </button>
        </div>

        {/* 2 & 3. Service Categories with Real Photography */}
        <div className="space-y-16">
          {SERVICES_DATA.map((service, index) => {
            const isReversed = index % 2 !== 0;
            return (
              <div
                key={service.id}
                className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center bg-[#FFFDFB] rounded-3xl p-6 sm:p-10 border border-[#EBDDE0] shadow-sm`}
              >
                {/* Media Container */}
                <div
                  className={`lg:col-span-5 ${isReversed ? 'lg:order-2' : 'lg:order-1'
                    }`}
                >
                  <div className="relative aspect-[4/5] rounded-2xl overflow-hidden border border-[#E9C58D]/40 shadow-md bg-white">
                    {service.image && (
                      <Image
                        src={service.image}
                        alt={`${service.title} by KLAWS BY K`}
                        fill
                        sizes="(max-width: 1024px) 100vw, 40vw"
                        className="object-cover hover:scale-105 transition-transform duration-700"
                      />
                    )}
                    <div className="absolute top-4 left-4">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFFDFB]/95 text-[10px] font-semibold uppercase tracking-widest text-[#33272B] border border-[#EBDDE0] shadow-xs">
                        <Sparkles className="w-3 h-3 text-[#E9C58D]" />
                        <span>KLAWS BY K Signature</span>
                      </span>
                    </div>
                  </div>
                </div>

                {/* Details Container */}
                <div
                  className={`lg:col-span-7 flex flex-col justify-center ${isReversed ? 'lg:order-1' : 'lg:order-2'
                    }`}
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F3A9B8]">
                    {service.tagline}
                  </p>
                  <h3 className="font-display text-2xl sm:text-3xl md:text-4xl font-semibold text-[#33272B] mt-1.5 leading-snug">
                    {service.title}
                  </h3>
                  <p className="mt-4 text-sm sm:text-base text-[#33272B]/80 font-body leading-relaxed">
                    {service.description}
                  </p>

                  {/* Key Service Highlights */}
                  <div className="mt-6">
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-[#33272B] mb-3">
                      Service Highlights:
                    </h4>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {service.features.map((feature, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2 text-xs text-[#33272B]/75 font-body"
                        >
                          <div className="w-4 h-4 rounded-full bg-[#EBDDE0]/50 text-[#33272B] flex items-center justify-center shrink-0 mt-0.5">
                            <Check className="w-2.5 h-2.5" />
                          </div>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Customisation Options */}
                  <div className="mt-6 pt-5 border-t border-[#EBDDE0]">
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-[#33272B] mb-2.5">
                      Personalization &amp; Style:
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {service.customisationNotes.map((note, idx) => (
                        <span
                          key={idx}
                          className="text-[11px] px-3 py-1 rounded-full bg-[#EBDDE0]/30 text-[#33272B]/80 font-body"
                        >
                          • {note}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Enquiry Action Button */}
                  <div className="mt-8">
                    <button
                      type="button"
                      onClick={() => handleEnquireService(service.title, service.enquiryMessage)}
                      className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#33272B] text-[#FFFDFB] hover:bg-[#F3A9B8] hover:text-[#33272B] transition-colors shadow-sm cursor-pointer"
                    >
                      <MessageCircle className="w-4 h-4 text-[#E9C58D]" />
                      <span>Enquire About {service.title}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 5. Appointment Process */}
      <section className="bg-gradient-to-b from-[#EBDDE0]/20 to-[#FFFDFB] py-16 md:py-24 border-y border-[#EBDDE0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Seamless Experience"
            title="How Appointments &amp; Orders Work"
            description="A transparent, simple 4-step process designed to ensure your nail inspiration is executed with perfection."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
            {APPOINTMENT_STEPS.map((step) => (
              <div
                key={step.step}
                className="relative p-6 sm:p-8 rounded-3xl bg-[#FFFDFB] border border-[#EBDDE0] shadow-xs flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-[#EBDDE0]/40 border border-[#E9C58D]/30 flex items-center justify-center font-display text-xl font-bold text-[#33272B] mb-5">
                    0{step.step}
                  </div>
                  <h4 className="font-display text-xl font-semibold text-[#33272B]">
                    {step.title}
                  </h4>
                  <p className="mt-3 text-xs sm:text-sm text-[#33272B]/70 font-body leading-relaxed">
                    {step.description}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-[#EBDDE0]/40 flex items-center gap-1.5 text-[11px] text-[#F3A9B8] font-semibold uppercase tracking-wider">
                  <span>Step {step.step} of 4</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Instagram Direct Enquiry CTA */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <InstagramCTA
          title="Ready to book an appointment or order a set?"
          tagline="Direct artist communication."
          description={`Send a direct message on Instagram to ${INSTAGRAM_HANDLE} with your preferred service, reference photos, or sizing questions. Kritika confirms slots directly with each client.`}
          customEnquiry="Hi Kritika! I'd love to enquire about your service availability and booking a slot in Ulhasnagar/Kalyan."
        />
      </div>
    </div>
  );
}
