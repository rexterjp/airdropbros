
"use client";

import { airdrops } from '@/lib/airdrops';
import { notFound, useParams } from 'next/navigation';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { StrategyChecklist } from '@/components/StrategyChecklist';
import { QuickLinks } from '@/components/QuickLinks';
import { useEffect, useState } from 'react';

// This is the actual client component that renders the page.
function AirdropDetailClient() {
  const params = useParams();
  const slug = typeof params.slug === 'string' ? params.slug : '';
  const airdrop = airdrops.find(a => a.name.toLowerCase().replace(/\s+/g, '-') === slug);

  // We need to handle the case where the airdrop is not found on the client side.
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

  const textColor = ['bg-accent-yellow'].includes(airdrop.color) ? 'text-black' : 'text-white';
  const riskColor = airdrop.scamRisk === 'LOW' ? 'text-green-600' : airdrop.scamRisk === 'MEDIUM' ? 'text-yellow-500' : 'text-red-500';
  const riskBgColor = airdrop.scamRisk === 'LOW' ? 'bg-green-600' : airdrop.scamRisk === 'MEDIUM' ? 'bg-yellow-500' : 'bg-red-500';

  return (
    <div className={`relative min-h-screen ${airdrop.color} ${textColor}`}>
       <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(0,0,0,0.08)_1px,_transparent_1px)] bg-[length:20px_20px] opacity-50"></div>

       <div className="sticky top-0 left-0 p-4 z-20">
         <Link href="/" className="group flex items-center gap-2 font-headline uppercase text-lg border-4 border-black px-6 py-3 transition-all duration-200 bg-black text-white hover:bg-white hover:text-black shadow-hard">
            <ArrowLeft className="w-6 h-6 transition-transform group-hover:-translate-x-1" />
            <span className="hidden md:inline">Back to List</span>
         </Link>
       </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 pb-8 md:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column */}
        <div className="lg:col-span-1">
          <div className={`border-4 border-current p-6 md:p-8 shadow-hard bg-background/20 backdrop-blur-sm relative overflow-hidden`}>
            <div className={`absolute top-4 right-4 border-4 -rotate-12 ${riskColor} opacity-80`} style={{ fontFamily: '"Courier New", Courier, monospace' }}>
              <div className={`px-2 py-1 border-2 border-dashed ${riskColor}`}>
                <span className={`absolute -inset-2 ${riskBgColor} opacity-10`}></span>
                SCAM RISK: {airdrop.scamRisk}
              </div>
            </div>

            <div className="flex justify-between items-start">
              <span className="font-headline text-sm inline-block border-2 border-current px-2 py-0.5 bg-black/20">
                [TIER {airdrop.tier}]
              </span>
              <span className="font-body text-sm font-bold uppercase">{airdrop.status}</span>
            </div>

            <h1 className="font-headline text-6xl md:text-8xl uppercase my-8 text-center break-words">
              {airdrop.name}
            </h1>

            <div className="border-y-2 border-current py-4 font-body text-sm space-y-2">
              <div className="grid grid-cols-2 gap-2">
                <div className="flex justify-between"><span>RAISED:</span> <span className="font-bold">{airdrop.raised}</span></div>
                <div className="flex justify-between"><span>BACKER:</span> <span className="font-bold">{airdrop.backer}</span></div>
                <div className="flex justify-between"><span>CHAIN:</span> <span className="font-bold">{airdrop.chain}</span></div>
                <div className="flex justify-between"><span>CATEGORY:</span> <span className="font-bold">{airdrop.category}</span></div>
              </div>
            </div>
            
            <a href="#" className={`w-full mt-8 flex items-center justify-center gap-2 font-headline uppercase text-xl border-4 border-black px-6 py-4 transition-all duration-200 ${textColor === 'text-white' ? 'bg-white text-black hover:bg-opacity-80' : 'bg-black text-white hover:bg-opacity-80'}`}>
                {airdrop.actionText}
                <ArrowRight className="w-6 h-6 transition-transform group-hover:translate-x-2" />
            </a>
          </div>
          <div className="mt-4 border-4 border-black p-4 bg-black/20 shadow-hard">
            <h3 className="font-headline text-lg uppercase">COPY RPC</h3>
            <p className="font-mono text-xs bg-black/50 p-2 mt-2 break-all">https://monad.rpc.node</p>
          </div>
        </div>

        {/* Right Column */}
        <div className="lg:col-span-2">
          <div className="border-4 border-black p-6 md:p-8 shadow-hard bg-background/20 backdrop-blur-sm h-full">
            <h2 className="font-headline text-4xl md:text-5xl uppercase mb-6">📝 CARA GARAP (STEP-BY-STEP)</h2>
            {airdrop.strategy.length > 0 ? (
                <StrategyChecklist steps={airdrop.strategy} />
            ) : (
                <div className="text-center font-body py-16">
                    <p className="text-2xl font-bold">TUTORIAL COMING SOON</p>
                    <p>Check back later for a full guide on how to farm this airdrop.</p>
                </div>
            )}
          </div>
        </div>
      </div>

      <QuickLinks />
    </div>
  );
}


// This remains as the default export for the page route.
// It ensures that the page is treated as a client-side route from the start.
export default function AirdropPage() {
  return <AirdropDetailClient />;
}
