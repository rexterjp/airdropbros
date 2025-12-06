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

export default function Home() {
  const [filter, setFilter] = useState<AirdropCategory | 'ALL'>('ALL');

  const filteredAirdrops = useMemo(() => {
    return filter === 'ALL'
      ? airdrops
      : airdrops.filter(a => a.category === filter);
  }, [filter]);

  const handleCategoryChange = (category: AirdropCategory | 'ALL') => {
    setFilter(category);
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
        <AirdropGrid airdrops={filteredAirdrops} />
      </main>
      <Stickers />
    </div>
  );
}
