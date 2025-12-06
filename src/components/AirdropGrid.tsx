
import type { Airdrop } from '@/lib/airdrops';
import { AirdropCard } from '@/components/AirdropCard';
import { AnimatePresence, motion } from 'framer-motion';

export function AirdropGrid({ airdrops }: { airdrops: Airdrop[] }) {
    if (airdrops.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center text-center py-20 border-4 border-dashed border-black">
                <p className="font-headline text-4xl uppercase">Nothing Found</p>
                <p className="mt-2">Try a different filter, bro.</p>
            </div>
        )
    }

  return (
    <section id="catalog" className="mt-8">
      <div className="columns-1 md:columns-2 lg:columns-3 xl:columns-4 gap-6 space-y-6">
        {airdrops.map((airdrop, i) => (
          <AirdropCard key={airdrop.name} airdrop={airdrop} />
        ))}
      </div>
    </section>
  );
}
