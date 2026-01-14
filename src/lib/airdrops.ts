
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
  raised: string;
  backer: string;
  chain: string;
  scamRisk: 'LOW' | 'MEDIUM' | 'HIGH';
  seasons: AirdropSeason[];
};

export type AirdropSeason = {
    title: string;
    strategy: StrategyStep[];
}

export type StrategyStep = {
  title: string;
  description: string;
  action?: {
    text: string;
    url: string;
  }
}

const nexiraStrategy: StrategyStep[] = [
    { title: 'Join Testnet', description: 'Tambahkan RPC Nexira dan minta token faucet.', action: { text: 'REQUEST FAUCET', url: '#' } },
    { title: 'Gunakan dApps', description: 'Swap dan sediakan likuiditas di DEX utama Nexira.', action: { text: 'BUKA dAPP', url: '#' } },
    { title: 'Selesaikan Misi Galxe', description: 'Ikuti misi sosial dan on-chain di platform Galxe.', action: { text: 'LIHAT MISI', url: '#' } },
];

const allscaleStrategy: StrategyStep[] = [
    { title: 'Check Alokasi', description: 'Snapshot sudah dilakukan. Cek alokasi airdrop Anda di situs resmi.', action: { text: 'CHECK ELIGIBILITY', url: '#' } },
    { title: 'Tunggu Pengumuman Claim', description: 'Pantau terus pengumuman resmi untuk proses klaim token.' },
];


export const airdrops: Airdrop[] = [
  {
    name: 'Nexira',
    initial: 'N',
    tier: 'A',
    category: 'TESTNET',
    status: 'MASIH EARLY',
    cost: '$0',
    hype: 8,
    color: 'bg-accent-yellow',
    actionText: 'GASSKEUN',
    raised: '$50M',
    backer: 'Sequoia',
    chain: 'L2 EVM',
    scamRisk: 'LOW',
    seasons: [
        { title: "PHASE 1", strategy: nexiraStrategy },
    ],
  },
  {
    name: 'Allscale',
    initial: 'A',
    tier: 'S',
    category: 'RETRO',
    status: 'UDAH SNAPSHOT',
    cost: '$15+',
    hype: 9,
    color: 'bg-accent-green',
    actionText: 'LIHAT TUTOR',
    raised: '$150M',
    backer: 'a16z',
    chain: 'Omnichain',
    scamRisk: 'LOW',
    seasons: [{ title: "CLAIM", strategy: allscaleStrategy }],
  },
];



