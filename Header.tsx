import Link from 'next/link';

export default function Header() {
  return (
    <header className="header-shell">
      <div className="brand-mark">X</div>
      <div>
        <div className="brand-name">XINN STORE</div>
        <div className="brand-sub">Top up Roblox cepat, rapi, dan premium.</div>
      </div>
      <nav>
        <a href="#layanan">Layanan</a>
        <a href="#produk">Produk</a>
        <a href="#faq">FAQ</a>
        <Link href="/order-status">Cek Pesanan</Link>
        <Link href="/admin">Admin</Link>
      </nav>
    </header>
  );
}
