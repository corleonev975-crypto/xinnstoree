import { products } from './products';

export type OrderStatus = 'pending' | 'paid' | 'processing' | 'done' | 'failed';
export type PaymentMethod = 'allpay' | 'qris';

export type Order = {
  id: string;
  productId: string;
  productName: string;
  robux: number;
  amount: number;
  customerName: string;
  whatsapp: string;
  paymentMethod: PaymentMethod;
  paymentChannelLabel: string;
  status: OrderStatus;
  createdAt: string;
  expiresAt: string;
  qrPayload: string;
  notes: string[];
};

const globalForOrders = globalThis as unknown as { __xinnOrders?: Order[] };

const seedOrders: Order[] = [
  {
    id: 'XN' + Math.random().toString(36).slice(2, 8).toUpperCase(),
    productId: 'rbx-800',
    productName: 'Best Deal 800',
    robux: 800,
    amount: 65000,
    customerName: 'demo_user',
    whatsapp: '6281234567890',
    paymentMethod: 'qris',
    paymentChannelLabel: 'QRIS All Payment',
    status: 'paid',
    createdAt: new Date(Date.now() - 1000 * 60 * 45).toISOString(),
    expiresAt: new Date(Date.now() + 1000 * 60 * 15).toISOString(),
    qrPayload: 'DEMO-QRIS-XINN-STORE-800-65000',
    notes: ['Pembayaran terdeteksi otomatis.', 'Menunggu admin menyelesaikan order.']
  }
];

export const orderStore: Order[] = globalForOrders.__xinnOrders ?? seedOrders;
if (!globalForOrders.__xinnOrders) globalForOrders.__xinnOrders = orderStore;

export function createOrder(input: {
  productId: string;
  customerName: string;
  whatsapp: string;
  paymentMethod: PaymentMethod;
}) {
  const product = products.find((item) => item.id === input.productId);
  if (!product) throw new Error('Produk tidak ditemukan.');

  const id = 'XN' + Math.random().toString(36).slice(2, 10).toUpperCase();
  const createdAt = new Date();
  const expiresAt = new Date(createdAt.getTime() + 15 * 60 * 1000);

  const order: Order = {
    id,
    productId: product.id,
    productName: product.title,
    robux: product.robux,
    amount: product.price,
    customerName: input.customerName,
    whatsapp: input.whatsapp,
    paymentMethod: input.paymentMethod,
    paymentChannelLabel: input.paymentMethod === 'qris' ? 'QRIS All Payment' : 'AllPay Multi Channel',
    status: 'pending',
    createdAt: createdAt.toISOString(),
    expiresAt: expiresAt.toISOString(),
    qrPayload: `XINN|${id}|${product.price}|${input.paymentMethod.toUpperCase()}`,
    notes: [
      'Invoice berhasil dibuat.',
      input.paymentMethod === 'qris'
        ? 'Silakan scan QRIS sebelum waktu habis.'
        : 'Pilih kanal pembayaran setelah invoice terbentuk.'
    ]
  };

  orderStore.unshift(order);
  return order;
}

export function getOrder(id: string) {
  return orderStore.find((item) => item.id === id);
}

export function updateOrderStatus(id: string, status: OrderStatus, note?: string) {
  const order = getOrder(id);
  if (!order) return null;
  order.status = status;
  if (note) order.notes.push(note);
  return order;
}
