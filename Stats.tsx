export default function Stats() {
  const stats = [
    ['12.850+', 'Transaksi selesai'],
    ['99.4%', 'Pembayaran tervalidasi'],
    ['3 menit', 'Rata-rata verifikasi'],
    ['24/7', 'Support order masuk']
  ];

  return (
    <section className="stats-grid">
      {stats.map(([value, label]) => (
        <div className="stat-card" key={label}>
          <strong>{value}</strong>
          <span>{label}</span>
        </div>
      ))}
    </section>
  );
}
