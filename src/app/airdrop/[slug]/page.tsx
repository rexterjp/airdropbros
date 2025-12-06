
import { airdrops } from '@/lib/airdrops';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function AirdropPage({ params }: { params: { slug: string } }) {
  const airdrop = airdrops.find(a => a.name.toLowerCase().replace(/\s+/g, '-') === params.slug);

  if (!airdrop) {
    notFound();
  }

  const hypeColor = airdrop.hype >= 9 ? 'text-primary' : airdrop.hype >= 7 ? 'text-accent-yellow' : 'text-foreground';
  const textColor = ['bg-accent-yellow', 'bg-accent-green'].includes(airdrop.color) ? 'text-black' : 'text-white';

  return (
    <div className={`relative min-h-screen ${airdrop.color} ${textColor}`}>
      <div className="relative z-10 mx-auto max-w-4xl px-4 py-8 md:px-6 lg:px-8">
        <Link href="/" className="group flex items-center gap-2 font-body font-bold uppercase mb-8">
          <ArrowLeft className="w-5 h-5 transition-transform group-hover:-translate-x-1" />
          Back to list
        </Link>

        <div className="border-4 border-current p-6 md:p-8 shadow-hard bg-background/10">
          <div className="flex justify-between items-start">
            <span className="font-headline text-sm inline-block border-2 border-current px-2 py-0.5 bg-black/20">
              [TIER {airdrop.tier}]
            </span>
            <span className="font-body text-sm font-bold uppercase">{airdrop.status}</span>
          </div>

          <h1 className="font-headline text-6xl md:text-8xl uppercase my-8 text-center break-words">
            {airdrop.name}
          </h1>

          <div className="border-y-2 border-current py-4 font-body text-lg space-y-2">
            <div className="flex justify-between"><span>CATEGORY:</span> <span>{airdrop.category}</span></div>
            <div className="flex justify-between"><span>COST:</span> <span>{airdrop.cost}</span></div>
            <div className={`flex justify-between items-center`}>
                <span>HYPE METER:</span>
                <span className={`${hypeColor} font-headline text-2xl`}>{airdrop.hype}/10</span>
            </div>
          </div>
          
          <div className="mt-8 font-body text-center">
            <p className="text-lg">Tutorial coming soon...</p>
            <p>Check back later for a full guide on how to farm this airdrop.</p>
          </div>

           <a href="#" className={`w-full mt-8 flex items-center justify-center gap-2 font-headline uppercase text-xl border-4 border-black px-6 py-4 transition-all duration-200 ${textColor === 'text-white' ? 'bg-white text-black hover:bg-opacity-80' : 'bg-black text-white hover:bg-opacity-80'}`}>
              {airdrop.actionText}
              <ArrowLeft className="w-6 h-6 transition-transform group-hover:translate-x-2" />
          </a>
        </div>
      </div>
    </div>
  );
}
