"use client";

import { useState, useMemo } from 'react';
import { Hero } from '@/components/Hero';
import { FilterBar } from '@/components/FilterBar';
import { AirdropGrid } from '@/components/AirdropGrid';
import { Stickers } from '@/components/Stickers';
import { airdrops } from '@/lib/airdrops';
import type { AirdropCategory } from '@/lib/airdrops';
import { BackedByMarquee } from '@/components/BackedByMarquee';
import { Button } from '@/components/ui/button';

const ALL_CATEGORIES: (AirdropCategory | 'ALL')[] = ['ALL', 'TESTNET', 'MAINNET', 'RETRO', 'FAUCET'];
const ITEMS_PER_PAGE = 12;

export default function Home() {
  const [filter, setFilter] = useState<AirdropCategory | 'ALL'>('ALL');
  const [visibleCount, setVisibleCount] = useState(ITEMS_PER_PAGE);

  const filteredAirdrops = useMemo(() => {
    const airdropsToShow = filter === 'ALL'
      ? airdrops
      : airdrops.filter(a => a.category === filter);
    // Reset visible count when filter changes
    setVisibleCount(ITEMS_PER_PAGE);
    return airdropsToShow;
  }, [filter]);

  const visibleAirdrops = useMemo(() => {
    return filteredAirdrops.slice(0, visibleCount);
  }, [filteredAirdrops, visibleCount]);

  const handleLoadMore = () => {
    setVisibleCount(prevCount => prevCount + ITEMS_PER_PAGE);
  };
  
  const handleCategoryChange = (category: AirdropCategory | 'ALL') => {
    setFilter(category);
    setVisibleCount(ITEMS_PER_PAGE);
  }

  return (
    <div className="relative overflow-x-hidden bg-background min-h-screen">
      <main className="relative z-10 mx-auto max-w-7xl px-4 py-8 md:px-6 lg:px-8">
        <Hero />
        <BackedByMarquee />
        <FilterBar 
          categories={ALL_CATEGORIES}
          activeCategory={filter}
          onCategoryChange={handleCategoryChange}
        />
        <AirdropGrid airdrops={visibleAirdrops} />
        {visibleCount < filteredAirdrops.length && (
          <div className="mt-12 flex justify-center">
            <button 
              onClick={handleLoadMore} 
              className="group relative block"
            >
                <span className="absolute inset-0 border-[3px] border-black bg-black transition-transform transform-gpu group-hover:translate-x-1 group-hover:translate-y-1"></span>
                <span className="relative block border-[3px] border-black bg-accent-yellow px-8 py-4 font-headline text-xl uppercase text-black transition-colors group-hover:bg-black group-hover:text-accent-yellow">
                    Load More
                </span>
            </button>
          </div>
        )}
      </main>
      <Stickers />
    </div>
  );
}
