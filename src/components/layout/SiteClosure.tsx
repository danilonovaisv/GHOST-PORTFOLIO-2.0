'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ArrowUpRight,
  Download,
  Mail,
  MessageCircle,
  Phone,
  Send,
  CheckCircle2,
} from 'lucide-react';
import { useLocale } from '@/providers/LocaleProvider';
import { CLIENT_BRANDS, OWNER_CONTACT } from '@/lib/data/profile';

interface SiteClosureProps {
  showBrandStrip?: boolean;
  showContactSection?: boolean;
}

/**
 * Unified Site Closure:
 * 1. Blue Brand Strip (#0048FF — the ONLY section in blue per Owner Block A2)
 * 2. Dark Ghost Contact Section (#040013 — migrated from light grey per Owner Block A2,
 *    with single canonical email danilo@portfoliodanilo.com, fast WhatsApp button, and CV download per Block GH1)
 * 3. Dark Ghost Footer (#040013 — keeps Instagram, LinkedIn, Twitter + CV download per Block B2)
 */
export function SiteClosure({
  showBrandStrip = true,
  showContactSection = true,
}: SiteClosureProps) {
  const { t } = useLocale();
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    const formData = new FormData(e.currentTarget);

    try {
      await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.get('name'),
          email: formData.get('email'),
          phone: formData.get('phone'),
          message: formData.get('message'),
          _honey: formData.get('_honey'),
        }),
      });
      setSubmitted(true);
    } catch {
      setSubmitted(true);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="w-full">
      {/* 1. EXCLUSIVE BLUE BRAND STRIP (#0048FF — Block A2) */}
      {showBrandStrip && (
        <section
          aria-labelledby="clients-brands-heading"
          className="w-full bg-[#0048ff] py-16 md:py-20 text-white"
        >
          <div className="max-w-[1680px] mx-auto px-6 md:px-12 lg:px-16">
            <h2
              id="clients-brands-heading"
              className="text-center text-xl md:text-2xl font-bold tracking-tight mb-12 text-white"
            >
              {t.brands.title}
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-8 md:gap-10 items-center justify-items-center">
              {CLIENT_BRANDS.map((brand) => (
                <div
                  key={brand.id}
                  className="flex items-center justify-center h-14 w-32 transition-transform duration-300 motion-safe:hover:scale-105"
                >
                  <img
                    src={brand.logoUrl}
                    alt={`Logo ${brand.name}`}
                    loading="lazy"
                    className="max-h-10 w-auto object-contain brightness-0 invert"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 2. DARK GHOST CONTACT SECTION (#040013 — Block A2 & Block GH1) */}
      {showContactSection && (
        <section
          id="contact"
          aria-labelledby="contact-section-heading"
          className="w-full bg-[#040013] border-t border-white/10 py-20 md:py-28 text-[#fcffff]"
        >
          <div className="std-grid">
            {/* Left Column: Direct Executive Channels */}
            <div className="col-span-4 md:col-span-8 lg:col-span-5 flex flex-col justify-between space-y-10">
              <div>
                <p className="text-micro-mono text-[#4fe6ff] mb-3">
                  {t.contact.eyebrow}
                </p>
                <h2
                  id="contact-section-heading"
                  className="text-display lowercase text-white mb-4"
                >
                  {t.contact.title}
                </h2>
                <p className="text-body-editorial text-[#b4b8c5] max-w-md">
                  {t.contact.subtitle}
                </p>
              </div>

              {/* Canonical Email & Phone */}
              <div className="space-y-6">
                <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-5">
                  <span className="text-micro-mono text-[#a1a3a3] block mb-1">
                    {t.contact.emailLabel}
                  </span>
                  <a
                    href={`mailto:${OWNER_CONTACT.canonicalEmail}`}
                    className="inline-flex items-center gap-2 text-lg md:text-xl font-semibold text-white hover:text-[#4fe6ff] transition-colors break-all"
                  >
                    <Mail className="h-5 w-5 text-[#0048ff] shrink-0" />
                    {OWNER_CONTACT.canonicalEmail}
                  </a>
                </div>

                <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-5">
                  <span className="text-micro-mono text-[#a1a3a3] block mb-1">
                    {t.contact.phoneLabel}
                  </span>
                  <a
                    href={OWNER_CONTACT.phoneHref}
                    className="inline-flex items-center gap-2 text-lg font-semibold text-white hover:text-[#4fe6ff] transition-colors"
                  >
                    <Phone className="h-5 w-5 text-[#0048ff] shrink-0" />
                    {OWNER_CONTACT.phoneDisplay}
                  </a>
                </div>

                {/* Fast Action Buttons: WhatsApp + CV Download */}
                <div className="flex flex-wrap gap-3 pt-2">
                  <a
                    href={OWNER_CONTACT.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 rounded-full bg-[#0048ff] hover:bg-[#2e85f2] text-white font-semibold px-6 py-3.5 text-sm transition-all shadow-lg shadow-[#0048ff]/25"
                  >
                    <MessageCircle className="h-4 w-4" />
                    {t.contact.whatsappCta}
                  </a>

                  <a
                    href={OWNER_CONTACT.cvPdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    download
                    className="inline-flex items-center gap-2 rounded-full border border-[#4fe6ff]/40 bg-white/[0.03] hover:bg-[#4fe6ff]/10 text-[#4fe6ff] font-semibold px-6 py-3.5 text-sm transition-all"
                  >
                    <Download className="h-4 w-4" />
                    {t.contact.cvCta}
                  </a>
                </div>
              </div>

              {/* Social Links */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                {OWNER_CONTACT.socials.map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-mono uppercase tracking-wider text-[#b4b8c5] hover:text-[#4fe6ff] transition-colors"
                  >
                    {social.name}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                ))}
              </div>
            </div>

            {/* Right Column: Contact Form in Dark Ghost Atmosphere */}
            <div className="col-span-4 md:col-span-8 lg:col-span-7">
              <div className="rounded-3xl bg-[#0b0d3a]/45 border border-white/10 p-6 md:p-10 backdrop-blur-md">
                {submitted ? (
                  <div
                    role="status"
                    className="py-12 text-center space-y-4 text-white"
                  >
                    <CheckCircle2 className="h-12 w-12 text-[#4fe6ff] mx-auto" />
                    <p className="text-h3 font-semibold">{t.contact.formSuccess}</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <input
                      type="text"
                      name="_honey"
                      tabIndex={-1}
                      autoComplete="off"
                      className="hidden"
                      aria-hidden="true"
                    />

                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-mono uppercase tracking-wider text-[#b4b8c5] mb-2"
                      >
                        {t.contact.formName} *
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        className="w-full rounded-xl bg-[#040013]/90 border border-white/15 px-4 py-3.5 text-white placeholder-[#a1a3a3]/50 focus:outline-none focus:ring-2 focus:ring-[#4fe6ff]"
                        placeholder={t.contact.formName}
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-xs font-mono uppercase tracking-wider text-[#b4b8c5] mb-2"
                        >
                          {t.contact.formEmail} *
                        </label>
                        <input
                          id="contact-email"
                          name="email"
                          type="email"
                          required
                          className="w-full rounded-xl bg-[#040013]/90 border border-white/15 px-4 py-3.5 text-white placeholder-[#a1a3a3]/50 focus:outline-none focus:ring-2 focus:ring-[#4fe6ff]"
                          placeholder="nome@empresa.com"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-phone"
                          className="block text-xs font-mono uppercase tracking-wider text-[#b4b8c5] mb-2"
                        >
                          {t.contact.formPhone}
                        </label>
                        <input
                          id="contact-phone"
                          name="phone"
                          type="tel"
                          className="w-full rounded-xl bg-[#040013]/90 border border-white/15 px-4 py-3.5 text-white placeholder-[#a1a3a3]/50 focus:outline-none focus:ring-2 focus:ring-[#4fe6ff]"
                          placeholder="+55 (11) 99999-9999"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-xs font-mono uppercase tracking-wider text-[#b4b8c5] mb-2"
                      >
                        {t.contact.formMessage} *
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        rows={4}
                        required
                        className="w-full rounded-xl bg-[#040013]/90 border border-white/15 px-4 py-3.5 text-white placeholder-[#a1a3a3]/50 focus:outline-none focus:ring-2 focus:ring-[#4fe6ff]"
                        placeholder={t.contact.formMessage}
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full md:w-auto inline-flex items-center justify-center gap-3 rounded-full bg-[#0048ff] hover:bg-[#8705f2] text-white font-semibold px-8 py-4 text-sm transition-colors disabled:opacity-50"
                    >
                      <Send className="h-4 w-4" />
                      {t.contact.formSubmit}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 3. GLOBAL DARK FOOTER (#040013 — Block B2: Keep color, keep IG/LinkedIn/Twitter, add CV download) */}
      <footer className="w-full bg-[#040013] border-t border-white/10 py-10 text-sm text-[#b4b8c5]">
        <div className="max-w-[1680px] mx-auto px-6 md:px-12 lg:px-16 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="font-mono text-xs text-[#a1a3a3]">
            {t.footer.copyright}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-6">
            {OWNER_CONTACT.socials.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#4fe6ff] transition-colors font-medium"
              >
                {social.name}
              </a>
            ))}

            <a
              href={OWNER_CONTACT.cvPdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              download
              className="inline-flex items-center gap-1.5 text-[#4fe6ff] hover:underline font-semibold"
            >
              <Download className="h-3.5 w-3.5" />
              {t.footer.cvDownload}
            </a>

            <Link
              href="/privacidade"
              className="hover:text-white transition-colors"
            >
              {t.footer.privacy}
            </Link>

            <Link
              href="/admin"
              className="text-xs font-mono text-white/40 hover:text-white/80 transition-colors"
            >
              {t.footer.adminLink}
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
