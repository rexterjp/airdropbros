
"use client";

import { airdrops } from '@/lib/airdrops';
import { notFound, useParams } from 'next/navigation';
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, DollarSign, Users } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState, useMemo } from 'react';
import { QuickLinks } from '@/components/QuickLinks';

function AirdropDetailClient() {
  const params = useParams();
  const slug = typeof params.slug === 'string' ? params.slug : '';
  
  const [currentSeasonIndex, setCurrentSeasonIndex] = useState(0);

  const { airdrop } = useMemo(() => {
    const index = airdrops.findIndex(a => a.name.toLowerCase().replace(/\s+/g, '-') === slug);
    if (index === -1) {
      return { airdrop: null };
    }
    return { airdrop: airdrops[index] };
  }, [slug]);
  
  useEffect(() => {
    setCurrentSeasonIndex(0);
    window.scrollTo(0, 0);
  }, [slug]);

  const [isMounted, setIsMounted] = useState(false);
  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return null; // or a loading spinner
  }

  if (!airdrop) {
    notFound();
  }
  
  const currentSeason = airdrop.seasons[currentSeasonIndex];

  const handleSeasonNavigation = (direction: 'prev' | 'next') => {
    if (direction === 'next') {
      setCurrentSeasonIndex((prevIndex) => (prevIndex + 1) % airdrop.seasons.length);
    } else {
      setCurrentSeasonIndex((prevIndex) => (prevIndex - 1 + airdrop.seasons.length) % airdrop.seasons.length);
    }
  };
  
  return (
    <div className={`relative min-h-screen p-4 md:p-8 ${airdrop.color}`}>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(0,0,0,0.08)_1px,_transparent_1px)] bg-[length:20px_20px] opacity-50"></div>

      <div className="absolute top-4 left-4 z-20">
         <Link href="/" className="group flex items-center gap-2 font-headline uppercase text-lg border-4 border-black px-6 py-3 transition-all duration-200 bg-black text-white hover:bg-white hover:text-black shadow-hard">
            <ArrowLeft className="w-6 h-6 transition-transform group-hover:-translate-x-1" />
            <span className="hidden md:inline">Back</span>
         </Link>
      </div>
      
      <div className="relative z-10 flex items-center justify-center min-h-[calc(100vh-10rem)] pt-24 md:pt-16">
        {airdrop.seasons.length > 1 && (
            <button 
                onClick={() => handleSeasonNavigation('prev')}
                className="hidden md:flex items-center justify-center p-3 border-4 border-black bg-white hover:bg-muted transition-colors absolute left-4 lg:left-8 top-1/2 -translate-y-1/2 z-30"
            >
                <ChevronLeft className="w-8 h-8 text-black" />
            </button>
        )}

        <div className="bg-white border-4 border-black shadow-[8px_8px_0px_#000] w-full max-w-2xl mx-auto">
          <div className="relative p-6 md:p-8 border-b-4 border-black">
            <div className="absolute top-4 right-4 z-20 hidden lg:block">
              <QuickLinks direction="vertical" />
            </div>
            <h1 className="font-headline text-5xl md:text-7xl uppercase text-black">
              {airdrop.name}
            </h1>
            <div className="flex items-center gap-4 mt-4 font-body text-sm font-bold uppercase text-black/70">
              <span>TIER {airdrop.tier}</span>
              <span className="h-4 w-px bg-black/50"></span>
              <span>{airdrop.cost}</span>
              <span className="h-4 w-px bg-black/50"></span>
              <span>{airdrop.category}</span>
            </div>
          </div>
          
          <div className="p-6 md:p-8">
            <div className="flex justify-between items-center mb-4">
                <h2 className="font-headline text-3xl md:text-4xl uppercase text-black">📝 Cara Garap</h2>
                {airdrop.seasons.length > 1 && (
                    <div className="font-headline text-xl bg-black text-white px-3 py-1">
                        {currentSeason.title}
                    </div>
                )}
            </div>
            
            <p className="font-body text-base leading-relaxed mb-8">
              Ikuti langkah-langkah di bawah ini untuk berpartisipasi dalam airdrop {airdrop.name}. DYOR & NFA.
            </p>

            {currentSeason.strategy.length > 0 ? (
                 <ol className="list-none space-y-4 font-body">
                    {currentSeason.strategy.map((step, index) => (
                        <li key={index} className="flex items-start gap-4 border-b-2 border-dashed border-black/20 pb-4">
                            <span className="flex-shrink-0 flex items-center justify-center w-8 h-8 bg-black text-white font-headline text-lg mt-1">
                                {index + 1}
                            </span>
                            <div className="flex-grow">
                                <h3 className="font-bold text-lg">{step.title}</h3>
                                <p className="text-black/80">{step.description}</p>
                                {step.action && (
                                     <a href={step.action.url} target="_blank" rel="noopener noreferrer" className="inline-block mt-2 font-bold text-primary underline hover:text-black">
                                        {step.action.text} &rarr;
                                     </a>
                                )}
                            </div>
                        </li>
                    ))}
                </ol>
            ) : (
                <div className="text-center font-body py-12 border-2 border-dashed border-black">
                    <p className="text-2xl font-bold">TUTORIAL COMING SOON</p>
                    <p>Check back later for a full guide on how to farm this airdrop.</p>
                </div>
            )}

            <div className="mt-8 bg-gray-100 border-2 border-black p-4">
                <h3 className="font-headline text-2xl uppercase text-black mb-4">FUNDING INFO</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-body text-sm">
                    <div className="flex items-center gap-3">
                        <DollarSign className="w-8 h-8 text-primary"/>
                        <div>
                            <p className="uppercase text-gray-600 font-bold">RAISED</p>
                            <p className="font-bold text-lg text-black">{airdrop.raised}</p>
                        </div>
                    </div>
                     <div className="flex items-center gap-3">
                        <Users className="w-8 h-8 text-primary"/>
                        <div>
                            <p className="uppercase text-gray-600 font-bold">LEAD BACKER</p>
                            <p className="font-bold text-lg text-black">{airdrop.backer}</p>
                        </div>
                    </div>
                </div>
            </div>
          </div>
          
          <div className="p-6 md:p-8 border-t-4 border-black">
             <a href="#" className="group relative block w-full text-center">
                <span className="absolute inset-0 bg-black transition-transform transform-gpu group-hover:-translate-y-1"></span>
                <span className="relative flex items-center justify-center gap-2 border-[3px] border-black bg-white px-4 py-3 font-headline text-lg uppercase text-black transition-transform transform-gpu group-hover:-translate-y-1.5">
                    LINK GARAPAN (OFFICIAL)
                    <ArrowRight className="w-6 h-6" />
                </span>
            </a>
          </div>
        </div>

        {airdrop.seasons.length > 1 && (
            <button 
                onClick={() => handleSeasonNavigation('next')}
                className="hidden md:flex items-center justify-center p-3 border-4 border-black bg-white hover:bg-muted transition-colors absolute right-4 lg:right-8 top-1/2 -translate-y-1/2 z-30"
            >
                <ChevronRight className="w-8 h-8 text-black" />
            </button>
        )}

      </div>
      
       {/* Mobile navigation */}
       {airdrop.seasons.length > 1 && (
            <div className="md:hidden flex justify-between items-center mt-8">
                <button onClick={() => handleSeasonNavigation('prev')} className="flex items-center justify-center p-3 border-4 border-black bg-white">
                    <ChevronLeft className="w-8 h-8 text-black" />
                </button>
                <div className="lg:hidden w-full max-w-xs px-4">
                <QuickLinks direction="horizontal" />
                </div>
                <button onClick={() => handleSeasonNavigation('next')} className="flex items-center justify-center p-3 border-4 border-black bg-white">
                    <ChevronRight className="w-8 h-8 text-black" />
                </button>
            </div>
       )}

    </div>
  );
}

export default function AirdropPage() {
  return <AirdropDetailClient />;
}
