import React from 'react';
import Link from 'next/link';
import { Mail } from 'lucide-react';
import { SITE } from '@/lib/site.config';
import { getCategories } from '@/lib/data';
import { WhatsAppIcon } from './WhatsAppFab';

/**
 * Footer — Futurepedia pattern, our own links.
 * Top row: brand logo left, social icons right. Link grid: brand blurb,
 * Explore, AI tool categories in two sub-columns, Support. Bottom: centred
 * legal links, then centred copyright. No "About Store" paragraph.
 * No social profiles exist for the store, so the icon row links only to
 * our real channels: WhatsApp and email.
 */
export function Footer() {
  const categories = getCategories();
  const exploreLinks = [
    { href: '/discover/', label: 'Discover AI Tools' },
    { href: '/ai-tools/', label: 'All AI Tool Categories' },
    { href: '/compare/', label: 'Tool Comparisons' },
    { href: '/workflows/', label: 'AI Workflows' },
    { href: '/business/', label: 'For Business' },
    { href: '/whats-new/', label: "What's New" },
    { href: '/learn/', label: 'Learn' },
    { href: '/price-list/', label: 'Full Price List' },
    { href: '/blog/', label: 'Blog & Guides' },
  ];
  const supportLinks = [
    { href: '/faqs/', label: 'FAQs' },
    { href: '/payment-methods/', label: 'Payment Methods' },
    { href: '/refund-warranty-policy/', label: 'Refund & Warranty' },
    { href: '/about/', label: 'About Us' },
    { href: '/contact/', label: 'Contact Support' },
  ];

  return (
    <footer className="border-t border-separator bg-[var(--c-footer-bg)] text-text-secondary mt-16 transition-colors">
      <div className="max-w-[1376px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Top row: brand left, social icons right */}
        <div className="flex items-start justify-between gap-6">
          <Link href="/" className="flex items-center space-x-2.5 min-w-0">
            <img
              src="/logo-96.webp"
              alt="PakAITools Logo"
              width={34}
              height={34}
              className="w-8.5 h-8.5 rounded-lg object-contain flex-shrink-0"
            />
            <span className="font-display font-bold text-xl tracking-tight text-text leading-tight">
              {SITE.name}
            </span>
          </Link>
          <div className="flex items-center gap-4 pt-1.5 flex-shrink-0" aria-label="Contact PakAITools">
            <a
              href={`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent('Hi PakAITools, I have a question.')}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat on WhatsApp"
              className="text-text-secondary hover:text-accent transition-colors"
            >
              <WhatsAppIcon className="w-5 h-5" />
            </a>
            <a
              href={`mailto:${SITE.email}`}
              aria-label="Email PakAITools"
              className="text-text-secondary hover:text-accent transition-colors"
            >
              <Mail className="w-5 h-5" />
            </a>
          </div>
        </div>

        {/* Link grid */}
        <div className="grid grid-cols-2 md:grid-cols-12 gap-8 mt-10">
          {/* Brand blurb */}
          <div className="col-span-2 md:col-span-3">
            <p className="text-sm text-text-secondary leading-5 max-w-[280px]">
              AI tools and digital subscriptions in Pakistan, priced in PKR. No signup — order on
              WhatsApp.
            </p>
          </div>

          {/* Explore */}
          <div className="md:col-span-3">
            <h3 className="font-display font-semibold text-text text-[15px] mb-4">Explore</h3>
            <ul className="space-y-3 text-sm">
              {exploreLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="hover:text-accent transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* AI tool categories — two sub-columns */}
          <div className="col-span-2 md:col-span-4">
            <h3 className="font-display font-semibold text-text text-[15px] mb-4">
              AI tool categories
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6">
              <ul className="space-y-3 text-sm">
                {categories.slice(0, 8).map((cat) => (
                  <li key={cat.slug}>
                    <Link href={`/${cat.slug}/`} className="hover:text-accent transition-colors">
                      {cat.name}
                    </Link>
                  </li>
                ))}
              </ul>
              <ul className="space-y-3 text-sm">
                {categories.slice(8).map((cat) => (
                  <li key={cat.slug}>
                    <Link href={`/${cat.slug}/`} className="hover:text-accent transition-colors">
                      {cat.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Support */}
          <div className="md:col-span-2">
            <h3 className="font-display font-semibold text-text text-[15px] mb-4">Support</h3>
            <ul className="space-y-3 text-sm">
              {supportLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="hover:text-accent transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Centred legal links + copyright */}
        <div className="pt-8 mt-12 border-t border-separator text-center space-y-3">
          <p className="text-xs text-text-secondary leading-5 max-w-2xl mx-auto">
            Brand names and logos belong to their respective owners. {SITE.name} is an independent
            reseller and is not affiliated with, sponsored by, or officially partnered with them.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs">
            <Link
              href="/privacy-policy/"
              className="text-[var(--c-legal-link)] hover:underline"
            >
              Privacy Policy
            </Link>
            <Link href="/terms/" className="text-[var(--c-legal-link)] hover:underline">
              Terms of Service
            </Link>
          </div>
          <p className="text-xs text-[var(--c-copyright)]">
            © {new Date().getFullYear()} {SITE.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
