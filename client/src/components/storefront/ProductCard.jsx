import { CategoryBadge } from '../ui/Badge';
import { FoodImage } from '../ui/FoodImage';
import { formatRupiah, resolveProductImage } from '../../utils/format';

export function ProductCard({ product, onAddToCart }) {
  const isAvailable = product.is_available !== false;
  const imgSrc = resolveProductImage(product);

  return (
    <article className="bg-surface-container border border-outline-variant rounded-md p-gutter-md flex flex-col justify-between gap-gutter-md transition-colors duration-state-change ease-state-change hover:border-caramel-orange h-full">
      <div className="flex flex-col gap-gutter-md">
        <div className="aspect-[4/3] w-full overflow-hidden rounded bg-surface-container-low">
          <FoodImage
            src={imgSrc}
            alt={product.name}
            placeholderLabel={product.name}
            width="400"
            height="300"
            className={`w-full h-full object-cover ${!isAvailable ? 'opacity-60' : ''}`}
          />
        </div>
        <header className="flex flex-col gap-gutter-xs">
          <div className="flex items-center justify-between gap-gutter-sm flex-wrap">
            <CategoryBadge category={product.category} />
            {!isAvailable && (
              <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-error text-on-error font-label text-label-sm">
                Habis
              </span>
            )}
          </div>
          <h3 className="font-title text-title-lg text-primary">{product.name}</h3>
          <p className="font-body text-body-sm text-on-surface-variant text-pretty">
            {product.description || 'Martabak manis hangat dengan adonan lembut bersarang.'}
          </p>
        </header>
      </div>
      <footer className="flex flex-col gap-gutter-sm pt-gutter-sm border-t border-outline-variant">
        <div className="flex items-baseline justify-between">
          <span className="font-body text-body-sm text-on-surface-variant">1 Loyang</span>
          <span className="font-title text-title-lg text-primary tabular-nums">
            {formatRupiah(product.price)}
          </span>
        </div>
        <button
          type="button"
          disabled={!isAvailable}
          onClick={() => onAddToCart(product)}
          className={`inline-flex items-center justify-center gap-gutter-sm w-full font-label text-label-lg px-gutter-md py-2.5 min-h-[44px] rounded transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-caramel-orange ${
            isAvailable
              ? 'bg-primary text-on-primary hover:bg-secondary'
              : 'bg-surface-container-high text-on-surface-variant'
          }`}
        >
          <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
            {isAvailable ? 'add_shopping_cart' : 'block'}
          </span>
          <span>{isAvailable ? 'Tambah ke Keranjang' : 'Stok Habis'}</span>
        </button>
      </footer>
    </article>
  );
}
