import { useState } from 'react'
import clsx from 'clsx'
import Badge from './Badge'
import VariantSelector from './VariantSelector'
import QuantityStepper from './QuantityStepper'
import ImageWithSkeleton from './ImageWithSkeleton'
import ProductModal from './ProductModal'
import { useBundle } from '../hooks/useBundle'
import { getTotalQuantity } from '../utils/helpers'
import '../styles/product-card.css'

const ProductInfo = ({ title, description, onLearnMore }) => (
  <div className="product-card__info">
    <h3 className="mb-1 text-base font-bold text-[var(--text-primary)]">{title}</h3>
    <p className="mb-0 text-sm leading-snug text-[var(--text-secondary)]">
      {description}{' '}
      <button
        type="button"
        onClick={onLearnMore}
        className="font-semibold text-[var(--primary)] hover:underline"
      >
        Learn More
      </button>
    </p>
  </div>
)

const ProductPrice = ({ price, comparePrice }) => (
  <div className="product-card__price flex flex-col items-end">
    {comparePrice > 0 && (
      <span className="text-sm text-[var(--danger)] line-through">
        ${comparePrice.toFixed(2)}
      </span>
    )}
    <span className="text-lg font-bold text-[var(--text-primary)]">
      ${price.toFixed(2)}
    </span>
  </div>
)

const ProductCard = ({ product }) => {
  const { setVariant, updateQuantity, getProductSelection } = useBundle()
  const [modalOpen, setModalOpen] = useState(false)
  const selection = getProductSelection(product.id)
  const hasVariants = product.variants.length > 0
  const selectedVariant = selection?.selectedVariant ?? product.selectedVariant
  const activeVariant = product.variants.find((variant) => variant.id === selectedVariant)
  const activeQuantity = hasVariants
    ? activeVariant?.quantity ?? 0
    : selection?.quantity ?? 0
  const totalQuantity = hasVariants
    ? getTotalQuantity(product.variants)
    : activeQuantity

  const handleSelectVariant = (variantId) => {
    setVariant(product.id, variantId)
  }

  const handleDecrease = () => {
    updateQuantity(product.id, hasVariants ? selectedVariant : null, activeQuantity - 1)
  }

  const handleIncrease = () => {
    updateQuantity(product.id, hasVariants ? selectedVariant : null, activeQuantity + 1)
  }

  return (
    <>
      <article
  className={clsx(
    'product-card flex h-full flex-col rounded-[var(--radius)] border-2 bg-[var(--bg-card)] p-4 transition-colors',
    totalQuantity > 0
      ? 'border-[var(--border-active)]'
      : 'border-[var(--border)]',
    // الشاشات الأصغر من الابتوب
    'max-lg:flex-row max-lg:items-center max-lg:gap-3 max-lg:p-3',
  )}
>
    <div className="flex flex-col">
    <div className="mb-3">
          <Badge text={product.badge} />
        </div>

        <div className="product-card__image flex h-36 items-center justify-center">
          <ImageWithSkeleton
            src={product.image}
            alt={product.title}
            className="max-h-full max-w-full object-contain"
            skeletonClassName="h-28 w-28 rounded-lg"
            wrapperClassName="flex h-36 w-full items-center justify-center"
          />
        </div>
    </div>
        

        <div className="mt-3 flex flex-1 flex-col gap-3">
          <ProductInfo
            title={product.title}
            description={product.description}
            onLearnMore={() => setModalOpen(true)}
          />

          {hasVariants && (
            <VariantSelector
              variants={product.variants}
              selectedVariant={selectedVariant}
              onSelect={handleSelectVariant}
            />
          )}

          <div className="mt-auto flex items-end justify-between gap-3 pt-2">
            <QuantityStepper
              value={activeQuantity}
              onDecrease={handleDecrease}
              onIncrease={handleIncrease}
            />
            <ProductPrice price={product.price} comparePrice={product.comparePrice} />
          </div>
        </div>
      </article>

      {modalOpen && (
        <ProductModal product={product} onClose={() => setModalOpen(false)} />
      )}
    </>
  )
}

export default ProductCard
