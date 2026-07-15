import { HiTruck } from 'react-icons/hi2'

const SummaryShipping = () => {
  return (
    <div className="summary-section border-t border-[var(--border)] pt-4 mt-4">
      <h3 className="summary-section__title">Shipping</h3>

      <div className="summary-item flex items-center gap-3">
        <div className="summary-item__thumb flex shrink-0 items-center justify-center">
          <HiTruck className="h-6 w-6 text-[var(--success)]" />
        </div>

        <p className="summary-item__title mb-0 min-w-0 flex-1">Fast Shipping</p>

        <div className="w-[104px] shrink-0" />

        <div className="w-[88px] shrink-0 text-right">
          <span className="summary-item__price-old block line-through">$5.99</span>
          <span className="summary-item__price-current">FREE</span>
        </div>
      </div>
    </div>
  )
}

export default SummaryShipping
