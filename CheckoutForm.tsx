'use client';

import { useState } from 'react';
import { products, formatRupiah } from '@/lib/products';

export default function CheckoutForm() {
  const [selected, setSelected] = useState(products[1].id);
  const [customerName, setCustomerName] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'allpay' | 'qris'>('qris');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const current = products.find((item) => item.id === selected)!;

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productId: selected, customerName, whatsapp, paymentMethod })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Gagal membuat order');
      window.location.href = `/checkout/${data.order.id}`;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Terjadi kesalahan.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="checkout-panel" id="checkout">
      <div>
        <div className="section-label">Checkout Premium</div>
        <h2>Top up dengan tampilan mirip marketplace premium.</h2>
        <p>
          Pilih nominal, isi username Roblox dan WhatsApp, lalu lanjut ke pembayaran AllPay atau QRIS.
        </p>

        <div className="option-grid">
          {products.map((product) => (
            <button
              type="button"
              key={product.id}
              className={`option-card ${selected === product.id ? 'active' : ''}`}
              onClick={() => setSelected(product.id)}
            >
              <span>{product.robux} Robux</span>
              <strong>{formatRupiah(product.price)}</strong>
              <small>{product.title}</small>
            </button>
          ))}
        </div>
      </div>

      <form className="checkout-form" onSubmit={onSubmit}>
        <div className="summary-box">
          <span>Nominal dipilih</span>
          <strong>{current.robux} Robux</strong>
          <em>{formatRupiah(current.price)}</em>
        </div>

        <label>
          Username Roblox
          <input value={customerName} onChange={(e) => setCustomerName(e.target.value)} placeholder="Masukkan username Roblox" required />
        </label>

        <label>
          Nomor WhatsApp
          <input value={whatsapp} onChange={(e) => setWhatsapp(e.target.value)} placeholder="62812xxxx" required />
        </label>

        <div>
          <div className="label-title">Metode pembayaran</div>
          <div className="payment-choice-grid">
            <button type="button" className={paymentMethod === 'qris' ? 'pay-card active' : 'pay-card'} onClick={() => setPaymentMethod('qris')}>
              <strong>QRIS</strong>
              <span>Scan semua e-wallet & m-banking</span>
            </button>
            <button type="button" className={paymentMethod === 'allpay' ? 'pay-card active' : 'pay-card'} onClick={() => setPaymentMethod('allpay')}>
              <strong>AllPay</strong>
              <span>VA, e-wallet, retail, QRIS</span>
            </button>
          </div>
        </div>

        {error ? <div className="error-box">{error}</div> : null}

        <button className="btn-primary" disabled={loading}>
          {loading ? 'Membuat Invoice...' : 'Lanjutkan Pembayaran'}
        </button>

        <p className="small-note">
          Starter ini memakai alur demo payment agar bisa langsung kamu preview di GitHub/Vercel. Untuk live production, hubungkan gateway asli lewat env.
        </p>
      </form>
    </section>
  );
}
