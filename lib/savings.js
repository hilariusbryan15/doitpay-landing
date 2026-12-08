// PLACEHOLDER: kuota final belum ditetapkan. Ganti angka ini sebelum rilis.
export const FREE_QUOTA = 10;
export const ADMIN_FEE = 6500;
export const WAITLIST_URL = 'https://tally.so/r/rjJZQN';

export function savings(transfers, quota = FREE_QUOTA, fee = ADMIN_FEE) {
  const free = Math.min(transfers, quota);
  return { free, paid: transfers - free, month: free * fee, year: free * fee * 12 };
}

export const rupiah = (n) => 'Rp' + n.toLocaleString('id-ID');
