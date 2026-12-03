import React from 'react';
import Link from 'next/link';
import { ArrowRight, Scale, BookOpen, Newspaper } from 'lucide-react';

export interface ResourceItem {
  href: string;
  title: string;
  meta?: string;
}

function Column({
  icon,
  heading,
  items,
  viewAllHref,
  viewAllLabel,
}: {
  icon: React.ReactNode;
  heading: string;
  items: ResourceItem[];
  viewAllHref: string;
  viewAllLabel: string;
}) {
  if (items.length === 0) return null;
  return (
    <div className="rounded-2xl border border-separator bg-bg-card p-4 sm:p-5 flex flex-col">
      <h3 className="mb-3 pb-3 border-b border-separator/60">
        <Link
          href={viewAllHref}
          className="group inline-flex items-center gap-2.5 font-bold text-sm md:text-base text-text hover:text-accent transition-colors focus-visible:outline-none focus-visible:underline"
        >
          <span
            className="w-8 h-8 rounded-xl bg-accent-soft text-accent group-hover:bg-accent group-hover:text-accent-on flex items-center justify-center flex-shrink-0 transition-colors"
            aria-hidden="true"
          >
            {icon}
          </span>
          <span>{heading}</span>
        </Link>
      </h3>
      <ul className="space-y-3 list-none p-0 m-0 flex-1">
        {items.map((item) => (
          <li key={item.href} className="m-0 p-0">
            <Link
              href={item.href}
              className="block text-sm font-medium text-text hover:text-accent leading-snug line-clamp-2 transition-colors"
            >
              {item.title}
            </Link>
            {item.meta && <p className="text-xs text-text-tertiary mt-0.5">{item.meta}</p>}
          </li>
        ))}
      </ul>
      <div className="mt-4 pt-3 border-t border-separator/60">
        <Link
          href={viewAllHref}
          className="group inline-flex items-center justify-between w-full px-3.5 py-2 rounded-xl border border-accent/25 bg-accent-soft/70 hover:bg-accent text-accent hover:text-accent-on text-xs md:text-sm font-semibold shadow-subtle transition-all min-h-[40px]"
        >
          <span>{viewAllLabel}</span>
          <ArrowRight
            className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </Link>
      </div>
    </div>
  );
}

/**
 * Comparisons + buying guides + AI news as three light link lists
 * (9 links, no cards-with-paragraphs) instead of three separate card sections.
 */
export function HomeResourceLists({
  comparisons,
  guides,
  news,
}: {
  comparisons: ResourceItem[];
  guides: ResourceItem[];
  news: ResourceItem[];
}) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
      <Column
        icon={<Scale className="w-4 h-4" />}
        heading="Compare plans"
        items={comparisons}
        viewAllHref="/compare/"
        viewAllLabel="All comparisons"
      />
      <Column
        icon={<BookOpen className="w-4 h-4" />}
        heading="Buying guides"
        items={guides}
        viewAllHref="/blog/"
        viewAllLabel="All guides"
      />
      <Column
        icon={<Newspaper className="w-4 h-4" />}
        heading="AI news for Pakistan"
        items={news}
        viewAllHref="/ai-news/"
        viewAllLabel="All AI news"
      />
    </div>
  );
}

export default HomeResourceLists;
