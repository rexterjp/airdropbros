'use client';
import Image from 'next/image';
import { Copy, Star, Twitter } from 'lucide-react';

const FounderCard = ({ founder }: { founder: any }) => {
  if (!founder.image) {
    return null; // Or a loading state
  }
  return (
    <div className="bg-white border-[5px] border-black shadow-[8px_8px_0px_hsl(var(--secondary))] text-black p-6 relative break-inside-avoid">
        <div className="absolute top-4 right-4 flex items-center gap-2 font-body text-xs bg-black text-white px-2 py-1">
            <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
            <span>VERIFIED DEGEN</span>
        </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="group relative aspect-square md:col-span-1">
          <Image
            src={founder.image.src}
            width={founder.image.width}
            height={founder.image.height}
            alt={`Founder ${founder.name}`}
            className="w-full h-full object-cover grayscale transition-all duration-300 group-hover:grayscale-0 group-hover:scale-105"
            data-ai-hint={founder.image.aiHint}
          />
          <div className="absolute inset-0 bg-black opacity-20 group-hover:opacity-0 mix-blend-multiply"></div>
        </div>

        <div className="md:col-span-2">
          <h3 className="font-headline text-4xl uppercase">{founder.name}</h3>
          
          <div className="font-body text-sm mt-4 border-y-2 border-black py-2 space-y-1">
            <div className="flex justify-between"><span>CLASS:</span> <span className="font-bold">{founder.stats.class}</span></div>
            <div className="flex justify-between"><span>XP LVL:</span> <span className="font-bold">{founder.stats.xp}</span></div>
            <div className="flex justify-between"><span>MAIN SKILL:</span> <span className="font-bold">{founder.stats.skill}</span></div>
            <div className="flex justify-between"><span>WEAKNESS:</span> <span className="font-bold">{founder.stats.weakness}</span></div>
          </div>
          
          <p className="font-body text-sm mt-4">
            {founder.bio}
          </p>

          <div className="flex flex-col sm:flex-row gap-2 mt-6">
             <a href="#" className="group flex-grow relative block w-full text-center">
                <span className="absolute inset-0 border-[3px] border-black bg-black transition-transform transform-gpu group-hover:translate-x-1 group-hover:translate-y-1"></span>
                <span className="relative flex items-center justify-center gap-2 border-[3px] border-black bg-white px-4 py-2 font-headline text-lg uppercase text-black">
                    <Twitter className="w-5 h-5" />
                    FOLLOW X
                </span>
            </a>
             <button className="group flex-grow relative block w-full text-center">
                <span className="absolute inset-0 border-[3px] border-black bg-black transition-transform transform-gpu group-hover:translate-x-1 group-hover:translate-y-1"></span>
                <span className="relative flex items-center justify-center gap-2 border-[3px] border-black bg-white px-4 py-2 font-headline text-lg uppercase text-black">
                    <Copy className="w-5 h-5" />
                    COPY WALLET
                </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const foundersData = [
  {
    name: 'Satoshi',
    stats: {
      class: 'DEGEN_WARLORD',
      xp: 9999,
      skill: 'GEM HUNTING',
      weakness: 'RUG PULLS',
    },
    bio: 'Full-time airdrop hunter. Tidur cuma 4 jam, sisanya nge-faucet. Berhasil TP di Arbitrum & Optimism. Sekarang lagi pantau Monad.',
    imageKey: 'founder1',
  },
  {
    name: 'Vitalik',
    stats: {
      class: 'CODE_SHAMAN',
      xp: 8750,
      skill: 'ALPHA LEAKING',
      weakness: 'HIGH GAS FEES',
    },
    bio: 'Pawang smart contract & pembisik para VC. Kalau dia udah bersabda di Twitter, market pasti goyang. Hobinya deploy token meme.',
    imageKey: 'founder2',
  },
];

const DegenMarquee = () => {
    const marqueeText = "BUILT BY DEGENS • FOR DEGENS • TRUST CODE • NOT HUMANS •";
    const repeatedText = Array(10).fill(marqueeText).join(" ");

    return (
        <div className="relative flex overflow-x-hidden font-body font-bold text-secondary bg-transparent py-3 border-y-[3px] border-secondary my-16 rotate-1">
            <div className="animate-marquee whitespace-nowrap">
                <span className="mx-4">{repeatedText}</span>
            </div>
            <div className="animate-marquee whitespace-nowrap" aria-hidden="true">
                 <span className="mx-4">{repeatedText}</span>
            </div>
        </div>
    );
};

import { useEffect, useState } from 'react';

export function Founders() {
  const [hydratedFounders, setHydratedFounders] = useState<any[]>([]);

  useEffect(() => {
    import('@/lib/placeholder-images.json').then(placeholderImagesModule => {
      const placeholderImages = placeholderImagesModule.default;
      const dataWithImages = foundersData.map(founder => ({
        ...founder,
        image: (placeholderImages as any)[founder.imageKey],
      }));
      setHydratedFounders(dataWithImages);
    });
  }, []);

  return (
    <section className="bg-[#2E004F] py-20 my-16 -mx-4 md:-mx-6 lg:-mx-8 px-4 md:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2240%22%20height%3D%2240%22%20viewBox%3D%220%200%2040%2040%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cg%20fill%3D%22%23ccff00%22%20fill-opacity%3D%220.1%22%20fill-rule%3D%22evenodd%22%3E%3Cpath%20d%3D%22M0%2040L40%200H20L0%2020M40%2040V20L20%2040%22%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E')] opacity-30"></div>
        
        <div className="relative max-w-5xl mx-auto">
            <h2 className="font-headline text-7xl md:text-9xl uppercase text-white text-center mb-12">
                THE ALPHA
                <br />
                <span className="text-stroke-white">CALLERS</span>
            </h2>

            <div className="columns-1 lg:columns-2 gap-8 space-y-8">
                {hydratedFounders.map(founder => <FounderCard key={founder.name} founder={founder} />)}
            </div>
        </div>
        
        <DegenMarquee />

    </section>
  );
}