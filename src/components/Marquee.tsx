
import { Star } from "lucide-react";

export function Marquee() {
  const marqueeText = "💸 MENUJU JP BERSAMA • ⛽ GAS MURAH • 🚀 EARLY ACCESS •";
  const repeatedText = Array(5).fill(marqueeText).join(" ");

  return (
    <div className="relative flex overflow-x-hidden font-marquee uppercase text-lg md:text-xl border-y-4 border-black bg-accent-yellow py-2 -rotate-2 my-12 shadow-hard">
      <div className="flex animate-marquee whitespace-nowrap">
        <span className="flex items-center mx-4">{repeatedText}</span>
        <span className="flex items-center mx-4">{repeatedText}</span>
      </div>
    </div>
  );
}
