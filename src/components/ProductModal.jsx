import { HiXMark } from 'react-icons/hi2'
import ImageWithSkeleton from './ImageWithSkeleton'
import '../styles/product-card.css'

const ProductModal = ({ product, onClose }) => {
  if (!product) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
    >
      <button
        type="button"
        className="absolute inset-0 bg-black/40"
        onClick={onClose}
        aria-label="Close modal"
      />

      <div className="relative z-10 w-full max-w-md rounded-2xl bg-white p-6 shadow-[var(--shadow-md)]">
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-section)]"
          aria-label="Close"
        >
          <HiXMark className="h-5 w-5" />
        </button>

        <div className="mb-4 flex h-48 items-center justify-center">
          <ImageWithSkeleton
            src={product.image}
            alt={product.title}
            className="max-h-full max-w-full object-contain"
            skeletonClassName="h-40 w-40"
            wrapperClassName="flex h-full w-full items-center justify-center"
          />
        </div>

        <h2
          id="product-modal-title"
          className="mb-2 text-xl font-bold text-[var(--text-primary)]"
        >
          {product.title}
        </h2>

        <p className="mb-4 text-sm leading-relaxed text-[var(--text-secondary)]">
          {product.description}
        </p>

        <div className="flex items-end justify-between border-t border-[var(--border)] pt-4">
          <div>
            {product.comparePrice > 0 && (
              <span className="block text-sm text-[var(--old-price)] line-through">
                ${product.comparePrice.toFixed(2)}
              </span>
            )}
            <span className="text-2xl font-bold text-[var(--primary)]">
              ${product.price.toFixed(2)}
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg bg-[var(--primary)] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[var(--primary-hover)]"
          >
            Got it
          </button>
        </div>
      </div>
    </div>
  )
}

export default ProductModal
