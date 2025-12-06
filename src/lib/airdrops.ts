
export type AirdropCategory = 'TESTNET' | 'MAINNET' | 'RETRO' | 'FAUCET';

export type Airdrop = {
  name: string;
  initial: string;
  tier: 'S' | 'A' | 'B';
  category: AirdropCategory;
  status: 'MASIH EARLY' | 'UDAH SNAPSHOT' | 'OTW CAIR';
  cost: string;
  hype: number;
  color: string;
  actionText: 'GASSKEUN' | 'LIHAT TUTOR';
};

export const airdrops: Airdrop[] = [
  {
    name: 'Monad',
    initial: 'M',
    tier: 'S',
    category: 'TESTNET',
    status: 'MASIH EARLY',
    cost: '$0',
    hype: 9,
    color: 'bg-accent-yellow',
    actionText: 'GASSKEUN',
  },
  {
    name: 'Berachain',
    initial: 'B',
    tier: 'S',
    category: 'FAUCET',
    status: 'MASIH EARLY',
    cost: 'FREE',
    hype: 10,
    color: 'bg-accent-yellow',
    actionText: 'LIHAT TUTOR',
  },
  {
    name: 'LayerZero',
    initial: 'Z',
    tier: 'A',
    category: 'MAINNET',
    status: 'UDAH SNAPSHOT',
    cost: '$10+',
    hype: 8,
    color: 'bg-accent-green',
    actionText: 'GASSKEUN',
  },
  {
    name: 'ZkSync',
    initial: 'ZK',
    tier: 'A',
    category: 'RETRO',
    status: 'OTW CAIR',
    cost: '$5+',
    hype: 9,
    color: 'bg-accent-green',
    actionText: 'LIHAT TUTOR',
  },
  {
    name: 'Starknet',
    initial: 'S',
    tier: 'B',
    category: 'RETRO',
    status: 'OTW CAIR',
    cost: '$2+',
    hype: 7,
    color: 'bg-accent-yellow',
    actionText: 'GASSKEUN',
  },
  {
    name: 'EigenLayer',
    initial: 'E',
    tier: 'S',
    category: 'MAINNET',
    status: 'MASIH EARLY',
    cost: '$$$',
    hype: 10,
    color: 'bg-accent-green',
    actionText: 'LIHAT TUTOR',
  },
    {
    name: 'Scroll',
    initial: 'S',
    tier: 'A',
    category: 'TESTNET',
    status: 'MASIH EARLY',
    cost: '$0',
    hype: 8,
    color: 'bg-accent-yellow',
    actionText: 'GASSKEUN',
  },
  {
    name: 'Fuel',
    initial: 'F',
    tier: 'A',
    category: 'TESTNET',
    status: 'MASIH EARLY',
    cost: '$0',
    hype: 8,
    color: 'bg-accent-green',
    actionText: 'LIHAT TUTOR',
  },
];
