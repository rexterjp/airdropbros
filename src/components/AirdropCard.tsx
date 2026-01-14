
import type { Airdrop } from '@/lib/airdrops';
import { Button } from './ui/button';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

export function AirdropCard({ airdrop }: { airdrop: Airdrop }) {
    const hypeColor = airdrop.hype >= 9 ? 'text-primary' : airdrop.hype >= 7 ? 'text-accent-yellow' : 'text-foreground';

    const textColor = ['bg-accent-yellow', 'bg-accent-green'].includes(airdrop.color) ? 'text-black' : 'text-white';

    const slug = airdrop.name.toLowerCase().replace(/\s+/g, '-');

    return (
        <Link href={`/airdrop/${slug}`} className="group relative block break-inside-avoid rounded-none p-4 border-4 border-black shadow-hard transition-transform duration-300 ease-out hover:rotate-[-3deg] hover:scale-105 hover:z-10 card-bg-stripes">
            <div className={`${airdrop.color} absolute inset-0 -z-10`}></div>
            <div className={`absolute inset-0 flex items-center justify-center overflow-hidden -z-10`}>
                <span className="font-headline text-[12rem] md:text-[16rem] text-black opacity-10 select-none">{airdrop.initial}</span>
            </div>
            
            <div className={`relative z-10 flex flex-col justify-between h-full ${textColor}`}>
                <div>
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start">
                        <span className="font-headline text-xs inline-block border-2 border-current px-2 py-0.5 animate-blink bg-black/20 self-start">
                            [TIER {airdrop.tier}]
                        </span>
                        <span className="font-body text-xs font-bold uppercase mt-2 sm:mt-0">{airdrop.status}</span>
                    </div>

                    <h2 className="font-headline text-4xl md:text-6xl uppercase my-6 md:my-8 break-words text-center">
                        {airdrop.name}
                    </h2>
                </div>

                <div className="mt-auto">
                     <div className="flex justify-between items-center font-body text-xs md:text-sm font-bold uppercase border-y-2 border-current py-2">
                        <span>PLATFORM: {airdrop.category}</span>
                        <span>COST: {airdrop.cost}</span>
                     </div>
                     <div className="flex justify-between items-center font-body text-xs md:text-sm font-bold uppercase pt-2">
                        <span>RAISED:</span>
                        <span className={`font-headline text-base md:text-lg ${textColor === 'text-black' ? 'text-primary' : ''}`}>{airdrop.raised}</span>
                     </div>
                    <div className={`w-full mt-4 flex items-center justify-center gap-2 font-headline uppercase text-base md:text-lg border-4 border-black px-4 md:px-6 py-2 md:py-3 transition-all duration-200 ${textColor === 'text-white' ? 'bg-white text-black hover:bg-opacity-80' : 'bg-black text-white hover:bg-opacity-80'}`}>
                        {airdrop.actionText}
                        <ArrowRight className="w-5 h-5 md:w-6 md:h-6 transition-transform group-hover:translate-x-2" />
                    </div>
                </div>
            </div>
        </Link>
    );
}
