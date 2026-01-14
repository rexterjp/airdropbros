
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

const monadStrategyS1: StrategyStep[] = [
    { title: 'Add RPC Network', description: 'Step 1: Wajib add network dulu bang.', action: { text: 'ADD TO METAMASK', url: '#' } },
    { title: 'Request Faucet', description: 'Step 2: Minta token testnet di Discord.', action: { text: 'GO TO DISCORD', url: '#' } },
    { title: 'Bridge Assets', description: 'Bridge Sepolia ETH to Monad.' },
    { title: 'Swap on Ambient', description: 'Gas swap tipis-tipis biar kedata (5-10 txs).', action: { text: 'SWAP NOW', url: '#' } },
    { title: 'Deploy Contract', description: 'Note: Jangan lupa deploy contract kalau bisa. Optional tapi ngeri.' },
];

const monadStrategyS2: StrategyStep[] = [
    { title: 'Mint a DANK NFT', description: 'Go to the DANK Minter and mint a new NFT to your wallet.', action: { text: 'MINT DANK', url: '#' } },
    { title: 'Trade on Wormhole', description: 'Use the Wormhole bridge to send assets to another chain.', action: { text: 'USE WORMHOLE', url: '#' } },
    { title: 'Vote on Governance', description: 'Participate in a governance vote on the Monad snapshot page.' },
];


const berachainStrategy: StrategyStep[] = [
    { title: 'Request BERA Faucet', description: 'Minta token testnet BERA setiap 8 jam sekali.', action: { text: 'GO TO FAUCET', url: '#' } },
    { title: 'Swap di BEX', description: 'Tukarkan BERA dengan token lain seperti HONEY dan STGUSDC.', action: { text: 'SWAP DI BEX', url: '#' } },
    { title: 'Supply/Borrow di Bend', description: 'Gunakan STGUSDC atau HONEY untuk supply atau borrow.' },
    { title: 'Mint HONEY', description: 'Mint stablecoin HONEY menggunakan STGUSDC.' },
    { title: 'Buka Posisi di Berps', description: 'Lakukan trading perpetual dengan leverage di Berps.' },
];

const layerzeroStrategy: StrategyStep[] = [
    { title: 'Check Alokasi', description: 'Snapshot sudah dilakukan. Cek alokasi airdrop Anda di situs resmi.', action: { text: 'CHECK ELIGIBILITY', url: '#' } },
    { title: 'Tunggu Pengumuman Claim', description: 'Pantau terus pengumuman resmi untuk proses klaim token ZRO.' },
];

const zksyncStrategy: StrategyStep[] = [
    { title: 'Check Alokasi', description: 'Snapshot sudah dilakukan. Cek alokasi airdrop Anda di situs resmi.', action: { text: 'CHECK ELIGIBILITY', url: '#' } },
    { title: 'Tunggu Pengumuman Claim', description: 'Pantau terus pengumuman resmi untuk proses klaim token ZK.' },
];

const starknetStrategy: StrategyStep[] = [
    { title: 'Check Alokasi', description: 'Snapshot sudah dilakukan. Cek alokasi airdrop Anda di situs resmi.', action: { text: 'CHECK ELIGIBILITY', url: '#' } },
    { title: 'Tunggu Pengumuman Claim', description: 'Pantau terus pengumuman resmi untuk proses klaim token STRK.' },
];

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
    raised: '$225M',
    backer: 'Paradigm',
    chain: 'L1 EVM',
    scamRisk: 'LOW',
    seasons: [
        { title: "SEASON 1", strategy: monadStrategyS1 },
        { title: "SEASON 2", strategy: monadStrategyS2 }
    ],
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
    raised: '$42M',
    backer: 'Polychain',
    chain: 'L1 EVM',
    scamRisk: 'LOW',
    seasons: [{ title: "SEASON 1", strategy: berachainStrategy }],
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
    raised: '$263M',
    backer: 'a16z',
    chain: 'Omnichain',
    scamRisk: 'LOW',
    seasons: [{ title: "CLAIM", strategy: layerzeroStrategy }],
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
    raised: '$458M',
    backer: 'a16z',
    chain: 'L2 ZK-Rollup',
    scamRisk: 'LOW',
    seasons: [{ title: "CLAIM", strategy: zksyncStrategy }],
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
    raised: '$282.5M',
    backer: 'Paradigm',
    chain: 'L2 ZK-Rollup',
    scamRisk: 'LOW',
    seasons: [{ title: "CLAIM", strategy: starknetStrategy }],
  },
];
