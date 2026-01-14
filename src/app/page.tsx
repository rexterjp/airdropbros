"use client";

import { useState, useMemo } from 'react';
import { Hero } from '@/components/Hero';
import { FilterBar } from '@/components/FilterBar';
import { AirdropGrid } from '@/components/AirdropGrid';
import { Stickers } from '@/components/Stickers';
import { airdrops } from '@/lib/airdrops';
import type { AirdropCategory } from '@/lib/airdrops';
import { BackedByMarquee } from '@/components/BackedByMarquee';
import { Founders } from '@/components/Founders';
import { Pagination } from '@/components/Pagination';
import { CommunityCallout } from '@/components/CommunityCallout';
import { useRouter } from 'next/navigation';
import { CircleDollarSign, Star } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

const ALL_CATEGORIES: (AirdropCategory | 'ALL')[] = ['ALL', 'TESTNET', 'MAINNET', 'RETRO', 'FAUCET'];
const ITEMS_PER_PAGE = 12;

const topTokens = [
  "BTC", "ETH", "SOL", "BNB", "XRP", "DOGE", "TON", "ADA", "SHIB", "AVAX",
  "TRX", "DOT", "LINK", "BCH", "NEAR", "LTC", "MATIC", "PEPE", "UNI", "ICP"
];

const CollabStrip = () => {
    const marqueeContent = Array(4).fill(topTokens).flat();

    return (
        <div className="bg-black text-white font-body font-bold uppercase border-b-4 border-black py-2 text-sm md:text-base">
            <div className="flex items-center justify-center animate-marquee-slow whitespace-nowrap">
                {marqueeContent.map((token, index) => (
                    <div key={index} className="flex-shrink-0 flex items-center mx-4">
                        <span>{token}</span>
                        <CircleDollarSign className="w-5 h-5 mx-4 text-primary" />
                    </div>
                ))}
            </div>
        </div>
    );
};


export default function Home() {
  const router = useRouter();
  const [filter, setFilter] = useState<AirdropCategory | 'ALL'>('ALL');
  const [currentPage, setCurrentPage] = useState(1);

  const filteredAirdrops = useMemo(() => {
    return filter === 'ALL'
      ? airdrops
      : airdrops.filter(a => a.category === filter);
  }, [filter]);

  const totalPages = Math.ceil(filteredAirdrops.length / ITEMS_PER_PAGE);

  const paginatedAirdrops = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    const endIndex = startIndex + ITEMS_PER_PAGE;
    return filteredAirdrops.slice(startIndex, endIndex);
  }, [currentPage, filteredAirdrops]);

  const handleCategoryChange = (category: AirdropCategory | 'ALL') => {
    setFilter(category);
    setCurrentPage(1); // Reset to first page on filter change
    router.push('/', { scroll: false });
  }

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
      router.push('/', { scroll: false });
    }
  }

  return (
    <div className="relative overflow-x-hidden bg-background min-h-screen">
      <CollabStrip />
      <main className="relative z-10">
        <div className="mx-auto max-w-7xl px-4 py-8 md:px-6 lg:px-8">
          <Hero />
        </div>
        
        <div className="my-16">
          <BackedByMarquee />
        </div>

        <div className="mx-auto max-w-7xl px-4 py-8 md:px-6 lg:px-8">
          <FilterBar 
            categories={ALL_CATEGORIES}
            activeCategory={filter}
            onCategoryChange={handleCategoryChange}
          />
          <AirdropGrid airdrops={paginatedAirdrops} />
          {totalPages > 1 && (
              <Pagination 
                  currentPage={currentPage}
                  totalPages={totalPages}
                  onPageChange={handlePageChange}
              />
          )}

          <Separator className="my-16" />
          
          <Founders />
          
          <Separator className="my-16" />

          <CommunityCallout />
        </div>
      </main>
      <Stickers />
    </div>
  );
}
