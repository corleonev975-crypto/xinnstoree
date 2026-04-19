export type Product = {
  id: string;
  title: string;
  robux: number;
  price: number;
  badge?: string;
  description: string;
};

export const products: Product[] = [
  {
    id: 'rbx-400',
    title: 'Starter 400',
    robux: 400,
    price: 50000,
    badge: 'Fast',
    description: 'Cocok untuk pembelian ringan dengan proses cepat.'
  },
  {
    id: 'rbx-800',
    title: 'Best Deal 800',
    robux: 800,
    price: 65000,
    badge: 'Best Seller',
    description: 'Paket terlaris dengan value paling seimbang.'
  },
  {
    id: 'rbx-1000',
    title: 'Flex 1000',
    robux: 1000,
    price: 100000,
    description: 'Pilihan aman untuk top up rutin.'
  },
  {
    id: 'rbx-2000',
    title: 'Pro 2000',
    robux: 2000,
    price: 200000,
    description: 'Untuk kebutuhan besar dengan prioritas proses.'
  },
  {
    id: 'rbx-4500',
    title: 'Ultra 4500',
    robux: 4500,
    price: 500000,
    badge: 'Premium',
    description: 'Nominal besar untuk user intensif.'
  }
];

export const formatRupiah = (value: number) =>
  new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0
  }).format(value);
