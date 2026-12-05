'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, Search, Tag, Home, ChevronDown, LayoutList, Workflow, Briefcase, Sparkles, GraduationCap } from 'lucide-react';
import { SITE } from '@/lib/site.config';
import { CurrencyToggle } from './CurrencyToggle';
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

  // AI Directory dropdown items — Futurepedia pattern, our own pages.
  const directoryLinks = [
    { href: '/discover/', label: 'Browse Tools' },
    { href: '/ai-tools/', label: 'Browse by Category' },
    { href: '/compare/', label: 'Tool Comparisons' },
  ];
  const navLinkClass = (active: boolean) =>
    `inline-flex items-center gap-1 xl:gap-2 px-1 xl:px-2.5 py-1.5 rounded-xl transition-colors whitespace-nowrap flex-shrink-0 hover:bg-bg-subtle hover:text-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
      active ? 'bg-accent-soft/60 text-accent font-semibold' : ''
    }`;

  return (
    <>
      <header className="sticky top-0 z-40 bg-[var(--c-header)] backdrop-blur-md border-b border-[var(--c-header-border)] shadow-xs transition-colors">
        <div className="max-w-[1376px] mx-auto px-3 sm:px-6 lg:px-4 xl:px-6 h-[98px] flex items-center justify-between gap-1.5 xl:gap-4">
          {/* Brand Logo & Name */}
          <Link href="/" className="flex items-center space-x-2 sm:space-x-2.5 min-w-0 min-h-[44px] group">
            <img
              src="/logo-96.webp"
              alt="PakAITools Logo"
              width={34}
              height={34}
              className="w-8.5 h-8.5 rounded-lg object-contain transition-transform group-hover:scale-105 flex-shrink-0"
            />
            <div className="flex min-w-0">
              <span className="font-bold text-lg md:text-xl tracking-tight text-text leading-tight truncate">
                {SITE.name}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation: Futurepedia pattern — AI Directory dropdown, Workflows, For Business, What's New, Learn */}
          <nav
            aria-label="Main Navigation"
            className="hidden lg:flex flex-1 min-w-0 items-center justify-evenly max-w-[780px] mx-auto gap-0.5 xl:gap-2 text-base font-medium text-text whitespace-nowrap"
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
                className={navLinkClass(pathname === '/discover/' || pathname === '/ai-tools/' || pathname === '/compare/')}
              >
                <LayoutList className="w-4 h-4" aria-hidden="true" />
                <span>AI Directory</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform ${directoryOpen ? 'rotate-180' : ''}`}
                  aria-hidden="true"
                />
              </button>
              {directoryOpen && (
                <div className="absolute left-0 top-full pt-1 z-50">
                  <div className="w-56 rounded-2xl border border-separator bg-bg-card shadow-card p-2 space-y-0.5">
                    {directoryLinks.map((l) => (
                      <Link
                        key={l.href}
                        href={l.href}
                        onClick={() => setDirectoryOpen(false)}
                        className="block px-3 py-2.5 rounded-xl text-xs font-semibold text-text hover:bg-bg-subtle hover:text-accent transition-colors"
                      >
                        {l.label}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
            <Link href="/workflows/" className={navLinkClass(pathname === '/workflows/')}>
              <Workflow className="w-4 h-4" aria-hidden="true" />
              <span>Workflows</span>
            </Link>
            <Link href="/business/" className={navLinkClass(pathname === '/business/')}>
              <Briefcase className="w-4 h-4" aria-hidden="true" />
              <span>For Business</span>
            </Link>
            <Link href="/whats-new/" className={navLinkClass(pathname === '/whats-new/')}>
              <Sparkles className="w-4 h-4" aria-hidden="true" />
              <span>What&apos;s New</span>
            </Link>
            <Link href="/learn/" className={navLinkClass(pathname === '/learn/')}>
              <GraduationCap className="w-4 h-4" aria-hidden="true" />
              <span>Learn</span>
            </Link>
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-1 sm:gap-2 flex-shrink-0">
            {/* Search Button */}
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="flex items-center space-x-2 p-2 xl:px-2.5 sm:py-2 rounded-xl border border-separator text-text-secondary hover:text-text bg-bg-card hover:bg-bg-subtle transition-colors min-h-[40px] min-w-[40px] justify-center text-xs font-medium"
              aria-label="Search plans (Ctrl+K)"
            >
              <Search className="w-4 h-4 text-text-tertiary" />
              <kbd className="hidden xl:inline-block px-1.5 py-0.5 rounded bg-bg-subtle text-xs text-text-tertiary border border-separator/80">
                ⌘K
              </kbd>
            </button>

            {/* Currency toggle */}
            <CurrencyToggle />

            {/* Theme toggle (Desktop) */}
            <div className="hidden sm:block">
              <ThemeToggle />
            </div>

            {/* Desktop WhatsApp CTA Button */}
            <a
              href={headerWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden lg:inline-flex items-center justify-center bg-accent text-accent-on w-[127px] h-[33px] px-0 rounded-lg text-xs font-bold tracking-tight shadow-xs hover:opacity-95 transition-all whitespace-nowrap"
              aria-label="Chat on WhatsApp"
            >
              <WhatsAppIcon className="w-3.5 h-3.5 mr-1" />
              <span>Chat on WhatsApp</span>
            </a>

            {/* Mobile Home Icon */}
            <Link
              href="/"
              aria-label="Home"
              aria-current={pathname === '/' ? 'page' : undefined}
              className={`lg:hidden p-2 rounded-xl border border-separator text-text min-h-[40px] min-w-[40px] flex items-center justify-center bg-bg-card hover:bg-bg-subtle transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                pathname === '/' ? 'text-accent border-accent/40 bg-accent/5' : ''
              }`}
            >
              <Home className="w-4 h-4" aria-hidden="true" />
            </Link>

            {/* Mobile hamburger button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-2 rounded-xl border border-separator text-text min-h-[40px] min-w-[40px] flex items-center justify-center bg-bg-card hover:bg-bg-subtle transition-colors"
              aria-label="Open navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              <Menu className="w-5 h-5" />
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
