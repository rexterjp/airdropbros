import { BitcoinIcon } from './icons/BitcoinIcon';
import { EthereumIcon } from './icons/EthereumIcon';
import { SolanaIcon } from './icons/SolanaIcon';

export function Stickers() {
  return (
    <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
      <BitcoinIcon className="absolute w-24 h-24 top-[10%] left-[5%] opacity-10 -rotate-12" />
      <EthereumIcon className="absolute w-32 h-32 top-[15%] right-[10%] opacity-10 rotate-[15deg]" />
      <SolanaIcon className="absolute w-20 h-20 bottom-[15%] left-[12%] opacity-10 rotate-[25deg]" />
      <BitcoinIcon className="absolute w-16 h-16 bottom-[25%] right-[5%] opacity-10 rotate-[35deg]" />
      <EthereumIcon className="absolute w-28 h-28 top-[60%] left-[8%] opacity-10 -rotate-6" />
      <SolanaIcon className="absolute w-24 h-24 top-[75%] right-[12%] opacity-10 rotate-[180deg]" />
    </div>
  );
}
