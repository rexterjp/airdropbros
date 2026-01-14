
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

const monadStrategy: StrategyStep[] = [
    { title: 'Add RPC Network', description: 'Step 1: Wajib add network dulu bang.', action: { text: 'ADD TO METAMASK', url: '#' } },
    { title: 'Request Faucet', description: 'Step 2: Minta token testnet di Discord.', action: { text: 'GO TO DISCORD', url: '#' } },
    { title: 'Bridge Assets', description: 'Bridge Sepolia ETH to Monad.' },
    { title: 'Swap on Ambient', description: 'Gas swap tipis-tipis biar kedata (5-10 txs).', action: { text: 'SWAP NOW', url: '#' } },
    { title: 'Deploy Contract', description: 'Note: Jangan lupa deploy contract kalau bisa. Optional tapi ngeri.' },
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

const eigenlayerStrategy: StrategyStep[] = [
    { title: 'Restake ETH', description: 'Lakukan restaking ETH native atau Liquid Staking Token (LST) seperti stETH, rETH.', action: { text: 'RESTAKE NOW', url: '#' } },
    { title: 'Kumpulkan Poin', description: 'Poin diakumulasi berdasarkan jumlah dan durasi staking Anda.' },
    { title: 'Gunakan AVS', description: 'Gunakan aplikasi yang dibangun di atas EigenLayer (AVS) seperti KelpDAO atau Pendle.' },
];

const scrollStrategy: StrategyStep[] = [
    { title: 'Bridge ke Scroll', description: 'Gunakan bridge resmi untuk memindahkan ETH dari Ethereum ke Scroll.', action: { text: 'BRIDGE NOW', url: '#' } },
    { title: 'Lakukan Swap', description: 'Gunakan DEX di Scroll seperti SyncSwap atau Ambient untuk melakukan beberapa transaksi.' },
    { title: 'Sediakan Likuiditas', description: 'Tambahkan likuiditas ke pool di salah satu DEX.' },
    { title: 'Mint NFT', description: 'Cari dan mint NFT di marketplace seperti Zonic.' },
];

const fuelStrategy: StrategyStep[] = [
    { title: 'Install Wallet', description: 'Install Fuel Wallet atau Fuelet Wallet dari browser store.', action: { text: 'GET WALLET', url: '#' } },
    { title: 'Request Faucet', description: 'Minta token testnet melalui situs faucet resmi.' },
    { title: 'Gunakan dApps', description: 'Interaksi dengan dApps di ekosistem Fuel seperti Spark (DEX) dan lain-lain.' },
];

const taikoStrategy: StrategyStep[] = [
    { title: 'Add RPC & Faucet', description: 'Tambahkan jaringan testnet Taiko dan minta token faucet.', action: { text: 'LEARN HOW', url: '#' } },
    { title: 'Bridge Aset', description: 'Gunakan bridge resmi untuk memindahkan aset antar layer.' },
    { title: 'Swap & Add LP', description: 'Lakukan swap dan sediakan likuiditas di DEX yang tersedia.' },
    { title: 'Deploy Contract', description: 'Deploy smart contract sederhana untuk menambah bobot transaksi.' },
];

const zoraStrategy: StrategyStep[] = [
    { title: 'Bridge ke Zora', description: 'Gunakan bridge resmi untuk memindahkan ETH ke Zora Network.', action: { text: 'BRIDGE TO ZORA', url: '#' } },
    { title: 'Mint NFT Gratis', description: 'Cari dan mint beberapa NFT gratis (Free Mints) di platform Zora.' },
    { title: 'Buat Koleksi NFT', description: 'Buat koleksi NFT Anda sendiri di Zora.' },
    { title: 'Interaksi Harian/Mingguan', description: 'Lakukan transaksi secara rutin untuk membangun histori on-chain.' },
];

const defaultSnapshotStrategy: StrategyStep[] = [
    { title: 'Snapshot Selesai', description: 'Proses snapshot untuk airdrop ini telah selesai.' },
    { title: 'Tunggu Info Klaim', description: 'Pantau pengumuman resmi untuk mengetahui cara dan waktu klaim token.' },
];

const defaultMainnetStrategy: StrategyStep[] = [
    { title: 'Bridge Aset', description: 'Pindahkan aset ke jaringan yang dituju menggunakan bridge resmi atau Stargate.', action: { text: 'USE BRIDGE', url: '#' } },
    { title: 'Swap & LP', description: 'Lakukan swap dan sediakan likuiditas di DEX utama ekosistem.' },
    { title: 'Lending/Borrowing', description: 'Gunakan platform lending untuk meminjamkan atau meminjam aset.' },
];

const defaultTestnetStrategy: StrategyStep[] = [
    { title: 'Install Wallet', description: 'Pasang wallet yang sesuai dengan jaringan testnet.', action: { text: 'FIND WALLET', url: '#' } },
    { title: 'Minta Token Faucet', description: 'Kunjungi situs faucet atau Discord untuk mendapatkan token testnet.' },
    { title: 'Jelajahi Ekosistem', description: 'Gunakan berbagai dApps (DEX, Lending, NFT) yang tersedia di testnet.' },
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
    seasons: [{ title: "SEASON 1", strategy: monadStrategy }],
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
