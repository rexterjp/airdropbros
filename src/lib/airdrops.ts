
export type AirdropCategory = 'TESTNET' | 'MAINNET' | 'RETRO' | 'FAUCET' | 'GAMEFI' | 'WALLET';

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
  socials: {
    website: string;
    docs?: string;
    twitter: string;
    discord: string;
    telegram?: string;
  };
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
    { title: 'Hubungkan Akun', description: 'Hubungkan akun Google, X (Twitter), Discord, dan Telegram Anda.', action: { text: 'KUNJUNGI SITUS', url: 'https://www.nexira.ai/airdrops' } },
    { title: 'Selesaikan Tugas', description: 'Lakukan semua tugas yang tersedia di dasbor airdrop.' },
    { title: 'Check-in Harian', description: 'Jangan lupa untuk melakukan check-in setiap hari untuk mendapatkan poin tambahan.' },
    { title: 'Selesai', description: 'Ulangi tugas dan check-in harian secara rutin. Semoga beruntung!' },
];

const allscaleStrategy: StrategyStep[] = [
    { title: 'Daftar & Verifikasi Email', description: 'Kunjungi situs Allscale, masukkan email Anda, dan selesaikan proses verifikasi.', action: { text: 'DAFTAR DI SINI', url: 'https://dashboard.allscale.io/pay/register' } },
    { title: 'Verifikasi Email di Pengaturan', description: 'Masuk ke menu "Setting" dan pastikan email Anda sudah terverifikasi.' },
    { title: 'Selesaikan Tugas di Reward', description: 'Buka halaman "Reward" dan selesaikan semua tugas yang tersedia untuk mendapatkan Poin AS.' },
    { title: 'Selesai', description: 'Pantau terus untuk tugas-tugas baru. Semoga JP!' },
];


export const airdrops: Airdrop[] = [
  {
    name: 'Nexira',
    initial: 'N',
    tier: 'A',
    category: 'GAMEFI',
    status: 'MASIH EARLY',
    cost: '$0',
    hype: 8,
    color: 'bg-accent-yellow',
    actionText: 'GASSKEUN',
    raised: 'N/A',
    backer: 'Sequoia',
    chain: 'L2 EVM',
    scamRisk: 'LOW',
    seasons: [
        { title: "New Year’s Airdrop Campaign", strategy: nexiraStrategy },
        { title: "Season 2", strategy: [] },
        { title: "PRE TGE (10-15 Feb 2026)", strategy: [] },
    ],
    socials: {
        website: 'https://www.nexira.ai/',
        twitter: 'https://x.com/NexiraDAEP',
        discord: 'https://discord.com/invite/nexiradaep',
        telegram: 'https://t.me/NexiraOfficial'
    }
  },
  {
    name: 'Allscale',
    initial: 'A',
    tier: 'S',
    category: 'WALLET',
    status: 'MASIH EARLY',
    cost: '$0-adjust',
    hype: 9,
    color: 'bg-accent-green',
    actionText: 'GASSKEUN',
    raised: '$5M',
    backer: 'a16z',
    chain: 'Omnichain',
    scamRisk: 'LOW',
    seasons: [{ title: "AllScale Wallet Airdrop", strategy: allscaleStrategy }],
    socials: {
        website: 'https://allscale.io/',
        docs: 'https://docs.allscale.io/',
        twitter: 'https://x.com/allscaleio',
        discord: 'https://discord.com/invite/allscale'
    }
  },
];
