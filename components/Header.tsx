'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, Search, Tag, Home, ChevronDown, Library, Workflow, Briefcase, Sparkles, GraduationCap, Info, Bot, LayoutGrid, Scale } from 'lucide-react';
import { SITE } from '@/lib/site.config';
import { ThemeToggle } from './ThemeToggle';
import { SearchModal } from './SearchModal';
import { WhatsAppIcon } from './WhatsAppFab';
import { buildWhatsAppLink, getGeneralWhatsAppMessage } from '@/lib/whatsapp';

const ALL_15_CATEGORIES = [
  { name: 'AI Chatbots', url: '/ai-chatbots/' },
  { name: 'AI Video & Image', url: '/ai-video-image/' },
  { name: 'AI APIs', url: '/ai-apis/' },
  { name: 'Design & Creative', url: '/design-creative/' },
  { name: 'Video Editing', url: '/video-editing/' },
  { name: 'Streaming', url: '/streaming/' },
  { name: 'AI Voice & Audio', url: '/ai-voice-audio/' },
  { name: 'VPN & Privacy', url: '/vpn-privacy/' },
  { name: 'Education', url: '/education/' },
  { name: 'Productivity Software', url: '/productivity-software/' },
  { name: 'Developer Tools', url: '/developer-tools/' },
  { name: 'Cloud Storage', url: '/cloud-storage/' },
  { name: 'Antivirus', url: '/antivirus/' },
  { name: 'Antidetect & Proxies', url: '/antidetect-proxies/' },
  { name: 'Travel eSIM', url: '/esim/' },
];

export function Header() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  // Close menus on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  // Global Ctrl+K / Cmd+K listener & Escape listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
          }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const headerWaUrl = buildWhatsAppLink(getGeneralWhatsAppMessage());
  const [directoryOpen, setDirectoryOpen] = useState(false);

  // AI Directory dropdown items — Futurepedia pattern, our own pages
  // (his icons, our words).
  const directoryLinks = [
    { href: '/discover/', label: 'Browse Tools', description: 'Search plans from 88 brands', Icon: Bot },
    { href: '/ai-tools/', label: 'Browse by Category', description: 'Explore tools by discipline', Icon: LayoutGrid },
    { href: '/compare/', label: 'Tool Comparisons', description: 'Compare prices side by side', Icon: Scale },
  ];
  // His nav item, exact: h-9 px-3 gap-2 rounded-md text-sm font-medium.
  // Arbitrary values because this repo's golden scale shifts the named
  // classes (h-9=37.14px, px-3=12.58px, gap-2=7.77px, text-sm=14.19px).
  // Active item (seen on his /workflows): light warm-grey pill + blue
  // text/icon.
  const navLinkClass = (active: boolean) =>
    `inline-flex items-center justify-center h-[36px] px-[12px] gap-[8px] rounded-[6px] text-[14px] leading-[20px] font-medium transition-colors whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
      active
        ? 'bg-[#f6f4ef] dark:bg-white/10 text-accent'
        : 'text-text hover:bg-[#f7f6f3] dark:hover:bg-white/10'
    }`;

  return (
    <>
      {/* His header is fixed glass-strong; sticky renders identically
          without layout shift. Rendered (measured 2026-12-12): flat
          #F5F6FB bg, 1px top + bottom border #E2DFD7, total 98px
          (1 + 96 nav + 1). Glass alpha kept for scroll; base colour
          corrected from rgba(253,253,252) which rendered too white.
          Dark values are our dark header tokens at the same alphas. */}
      <header className="sticky top-0 z-40 bg-[rgba(245,246,251,0.95)] dark:bg-[rgba(11,17,30,0.95)] backdrop-blur-[20px] border-t border-b border-[rgba(218,212,200,0.7)] dark:border-[rgba(30,41,59,0.7)]">
        <div className="max-w-[1400px] mx-auto px-4 h-[64px] sm:h-[80px] lg:h-[96px] flex items-center justify-between lg:grid lg:grid-cols-[1fr_auto_1fr]">
          {/* Brand Logo & Name */}
          <Link href="/" className="flex items-center gap-[8px] shrink-0 justify-self-start">
            <img
              src="/logo-96.webp"
              alt="PakAITools Logo"
              width={48}
              height={48}
              className="h-[40px] w-[40px] lg:h-[48px] lg:w-[48px] rounded-lg object-contain flex-shrink-0 mix-blend-multiply dark:mix-blend-normal"
            />
            <span className="font-bold text-xl lg:text-2xl tracking-tight text-text leading-tight whitespace-nowrap">
              {SITE.name}
            </span>
          </Link>

          {/* Desktop Navigation: Futurepedia pattern — AI Directory
              dropdown, Workflows, For Business, What's New, Learn,
              About Us (his Newsletter position) */}
          <nav
            aria-label="Main Navigation"
            className="hidden lg:flex items-center justify-self-center gap-[4px]"
          >
            <div
              className="relative"
              onMouseEnter={() => setDirectoryOpen(true)}
              onMouseLeave={() => setDirectoryOpen(false)}
            >
              <button
                type="button"
                onClick={() => setDirectoryOpen((v) => !v)}
                aria-expanded={directoryOpen}
                aria-haspopup="true"
                aria-current={
                  pathname === '/ai-tools/' || pathname === '/compare/' ? 'page' : undefined
                }
                className={navLinkClass(pathname === '/ai-tools/' || pathname === '/compare/')}
              >
                <Library className="w-[16px] h-[16px]" aria-hidden="true" />
                <span>AI Directory</span>
                <ChevronDown
                  className={`w-[12px] h-[12px] transition-transform ${directoryOpen ? 'rotate-180' : ''}`}
                  aria-hidden="true"
                />
              </button>
              {directoryOpen && (
                /* pt-[8px] (not mt-[8px] on the panel) keeps the hover
                   bridge between button and menu; rendered offset is
                   the same 8px. */
                <div className="absolute left-0 top-full pt-[8px] z-50">
                  <div className="w-[288px] rounded-[6px] border border-separator bg-bg-card shadow-md p-[4px]">
                    {directoryLinks.map((l) => (
                      <Link
                        key={l.href}
                        href={l.href}
                        onClick={() => setDirectoryOpen(false)}
                        className="flex items-start gap-[12px] px-[8px] py-[10px] rounded-[2px] hover:bg-[rgba(86,123,235,0.1)] transition-colors"
                      >
                        <l.Icon className="w-[16px] h-[16px] text-accent mt-[2px] flex-shrink-0" aria-hidden="true" />
                        <span className="flex flex-col">
                          <span className="text-[14px] leading-none font-medium text-text">{l.label}</span>
                          <span className="text-[12px] leading-snug text-text-secondary">{l.description}</span>
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
            <Link
              href="/workflows/"
              aria-current={pathname === '/workflows/' ? 'page' : undefined}
              className={navLinkClass(pathname === '/workflows/')}
            >
              <Workflow className="w-[16px] h-[16px]" aria-hidden="true" />
              <span>Workflows</span>
            </Link>
            <Link
              href="/business/"
              aria-current={pathname === '/business/' ? 'page' : undefined}
              className={navLinkClass(pathname === '/business/')}
            >
              <Briefcase className="w-[16px] h-[16px]" aria-hidden="true" />
              <span>For Business</span>
            </Link>
            <Link
              href="/whats-new/"
              aria-current={pathname === '/whats-new/' ? 'page' : undefined}
              className={navLinkClass(pathname === '/whats-new/')}
            >
              <Sparkles className="w-[16px] h-[16px]" aria-hidden="true" />
              <span>What&apos;s New</span>
            </Link>
            <Link
              href="/learn/"
              aria-current={pathname === '/learn/' ? 'page' : undefined}
              className={navLinkClass(pathname === '/learn/')}
            >
              <GraduationCap className="w-[16px] h-[16px]" aria-hidden="true" />
              <span>Learn</span>
            </Link>
            <Link
              href="/about/"
              aria-current={pathname === '/about/' ? 'page' : undefined}
              className={navLinkClass(pathname === '/about/')}
            >
              <Info className="w-[16px] h-[16px]" aria-hidden="true" />
              <span>About Us</span>
            </Link>
          </nav>

          {/* Right cluster — his exact order: theme, Explore, CTA on
              desktop; theme + hamburger on mobile. The search button
              and currency toggle were removed from the header by owner
              decision 2026-12-12 (Ctrl+K search and the drawer's
              search button still work). */}
          <div className="flex items-center justify-self-end gap-[8px]">
            {/* Theme toggle — visible on mobile too, like his */}
            <ThemeToggle />

            {/* Explore (his Sign In position) */}
            <Link
              href="/discover/"
              aria-current={pathname === '/discover/' ? 'page' : undefined}
              className={`hidden lg:inline-flex items-center h-[36px] px-[12px] rounded-[6px] text-[14px] leading-[20px] font-medium transition-colors whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                pathname === '/discover/'
                  ? 'bg-[#f6f4ef] dark:bg-white/10 text-accent'
                  : 'text-text hover:bg-[#f7f6f3] dark:hover:bg-white/10'
              }`}
            >
              Explore
            </Link>

            {/* Chat on WhatsApp (his Get Started Free position, no icon) */}
            <a
              href={headerWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden lg:inline-flex items-center justify-center h-[36px] px-[12px] rounded-[6px] bg-accent text-white text-[14px] leading-[20px] font-medium whitespace-nowrap shadow-[0_2px_10px_rgba(86,123,235,0.35)] focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              aria-label="Chat on WhatsApp"
            >
              Chat on WhatsApp
            </a>

            {/* Mobile hamburger */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-[8px] text-text flex items-center justify-center"
              aria-label="Open navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              <Menu className="w-[24px] h-[24px]" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Slide-Over Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          {/* Backdrop overlay */}
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />

          {/* Slide-out Panel */}
          <div className="fixed top-0 right-0 bottom-0 w-[310px] sm:w-[360px] bg-bg-card shadow-2xl flex flex-col z-50 border-l border-separator">
            {/* Drawer Header */}
            <div className="p-4 border-b border-separator flex items-center justify-between bg-bg-subtle/50">
              <div className="flex items-center space-x-2">
                <img
                  src="/logo-96.webp"
                  alt="PakAITools Logo"
                  width={28}
                  height={28}
                  className="w-7 h-7 rounded-md object-contain"
                />
                <span className="font-bold text-base text-text">{SITE.name}</span>
              </div>
              <div className="flex items-center space-x-1">
                <ThemeToggle />
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 rounded-xl border border-separator text-text hover:bg-bg-subtle transition-colors min-h-[40px] min-w-[40px] flex items-center justify-center"
                  aria-label="Close navigation menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Drawer Scrollable Content */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {/* Quick Search inside Drawer */}
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setSearchOpen(true);
                }}
                className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl border border-separator bg-bg-subtle text-text-secondary text-xs font-medium min-h-[42px]"
              >
                <span className="flex items-center">
                  <Search className="w-4 h-4 mr-2 text-text-tertiary" />
                  Search all plans...
                </span>
                <kbd className="px-1.5 py-0.5 rounded bg-bg-card border border-separator text-xs">
                  Ctrl+K
                </kbd>
              </button>

              {/* Core Links Grid */}
              <div className="grid grid-cols-2 gap-2">
                <Link
                  href="/"
                  aria-label="Home"
                  aria-current={pathname === '/' ? 'page' : undefined}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`col-span-2 p-3 rounded-xl border border-separator bg-bg-subtle text-xs font-bold transition-colors flex items-center space-x-2 min-h-[44px] focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                    pathname === '/'
                      ? 'text-accent border-accent/40 bg-accent/5'
                      : 'text-text hover:text-accent hover:border-accent'
                  }`}
                >
                  <Home className="w-4 h-4 text-accent" aria-hidden="true" />
                  <span>Home</span>
                </Link>
                {[
                  { href: '/discover/', label: 'Browse Tools' },
                  { href: '/ai-tools/', label: 'Browse by Category' },
                  { href: '/compare/', label: 'Tool Comparisons' },
                  { href: '/workflows/', label: 'Workflows' },
                  { href: '/business/', label: 'For Business' },
                  { href: '/whats-new/', label: "What's New" },
                  { href: '/learn/', label: 'Learn' },
                  { href: '/about/', label: 'About Us' },
                ].map((l) => (
                  <Link
                    key={l.href}
                    href={l.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="p-3 rounded-xl border border-separator bg-bg-subtle text-xs font-bold text-text hover:text-accent hover:border-accent transition-colors flex items-center space-x-2 min-h-[44px]"
                  >
                    <span>{l.label}</span>
                  </Link>
                ))}
                <Link
                  href="/price-list/"
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-3 rounded-xl border border-separator bg-bg-subtle text-xs font-bold text-text hover:text-accent hover:border-accent transition-colors flex items-center space-x-2 min-h-[44px]"
                >
                  <Tag className="w-4 h-4 text-accent" />
                  <span>Price List</span>
                </Link>
              </div>

              {/* 15 Categories Section */}
              <div className="space-y-2 pt-2">
                <div className="flex items-center justify-between px-1">
                  <span className="text-xs font-bold text-text-tertiary uppercase tracking-wider">
                    Browse Categories
                  </span>
                  <Link
                    href="/categories/"
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-xs font-semibold text-accent hover:underline"
                  >
                    All 15 hubs →
                  </Link>
                </div>
                <div className="grid grid-cols-1 gap-1">
                  {ALL_15_CATEGORIES.map((cat) => (
                    <Link
                      key={cat.url}
                      href={cat.url}
                      onClick={() => setMobileMenuOpen(false)}
                      className="px-3 py-2 rounded-lg text-xs font-medium text-text hover:bg-bg-subtle hover:text-accent transition-colors flex items-center justify-between"
                    >
                      <span>{cat.name}</span>
                      <span className="text-xs text-text-tertiary">→</span>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Trust & Policy Links */}
              <div className="pt-2 border-t border-separator space-y-1 text-xs">
                <div className="grid grid-cols-2 gap-2 py-1 text-text-secondary">
                  <Link
                    href="/faqs/"
                    onClick={() => setMobileMenuOpen(false)}
                    className="hover:text-text py-1"
                  >
                    FAQs
                  </Link>
                  <Link
                    href="/refund-warranty-policy/"
                    onClick={() => setMobileMenuOpen(false)}
                    className="hover:text-text py-1"
                  >
                    Refund &amp; Warranty
                  </Link>
                  <Link
                    href="/about/"
                    onClick={() => setMobileMenuOpen(false)}
                    className="hover:text-text py-1"
                  >
                    About Us
                  </Link>
                  <Link
                    href="/contact/"
                    onClick={() => setMobileMenuOpen(false)}
                    className="hover:text-text py-1"
                  >
                    Contact Support
                  </Link>
                  <Link
                    href="/privacy-policy/"
                    onClick={() => setMobileMenuOpen(false)}
                    className="hover:text-text py-1"
                  >
                    Privacy Policy
                  </Link>
                </div>
              </div>
            </div>

            {/* Drawer Bottom WhatsApp CTA */}
            <div className="p-4 border-t border-separator bg-bg-subtle/50">
              <a
                href={headerWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center bg-accent text-accent-on px-4 py-3 rounded-xl font-bold text-xs shadow-sm hover:opacity-95 transition-opacity min-h-[44px]"
              >
                <WhatsAppIcon className="w-4 h-4 mr-2" />
                <span>Chat on WhatsApp (+92 321 9305619)</span>
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Global Search Modal */}
      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
