
import { Star } from "lucide-react";

const MarqueeItem = () => (
    <div className="flex items-center">
        <span className="mx-4">MENUJU JP BERSAMA</span>
        <Star className="w-5 h-5 text-black fill-black" />
        <span className="mx-4">GAS MURAH</span>
        <Star className="w-5 h-5 text-black fill-black" />
        <span className="mx-4">EARLY ACCESS</span>
        <Star className="w-5 h-5 text-black fill-black" />
    </div>
);

export function Marquee() {
  const items = Array(10).fill(0);

  return (
    <div className="relative flex overflow-x-hidden font-marquee uppercase text-lg md:text-xl border-y-4 border-black bg-primary py-2 -rotate-2 my-12 shadow-hard text-primary-foreground">
      <div className="animate-marquee whitespace-nowrap flex">
        {items.map((_, i) => <MarqueeItem key={`marquee1-${i}`} />)}
      </div>
       <div className="absolute top-0 animate-marquee2 whitespace-nowrap flex">
         {items.map((_, i) => <MarqueeItem key={`marquee2-${i}`} />)}
      </div>
    </div>
  );
}
