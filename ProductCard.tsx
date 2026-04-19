import Link from 'next/link';
import { Product, formatRupiah } from '@/lib/products';

export default function ProductCard({ product }: { product: Product }) {
  return (
    <article className="product-card">
      {product.badge ? <span className="badge">{product.badge}</span> : null}
      <div className="coin-stack" aria-hidden>
        <span />
        <span />
        <span />
      </div>
      <div className="product-robux">{product.robux} Robux</div>
      <h3>{product.title}</h3>
      <p>{product.description}</p>
      <div className="price-row">
        <strong>{formatRupiah(product.price)}</strong>
        <Link href={`/#checkout`} className="btn-secondary">
          Pilih Paket
        </Link>
      </div>
    </article>
  );
}
