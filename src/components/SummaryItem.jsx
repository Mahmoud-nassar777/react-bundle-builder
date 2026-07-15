import QuantityStepper from './QuantityStepper'

const SummaryItem = ({
    title,
    image,
    price,
    comparePrice,
    quantity,
    isFree = false,
    isMonthly = false,
    showStepper = true,
    onDecrease,
    onIncrease,
}) => {
    const lineTotal = isMonthly ? price : price * quantity
    const lineCompare = comparePrice > 0 ? comparePrice * (isMonthly ? 1 : quantity) : 0
    const showCompare = isFree ? lineCompare > 0 : lineCompare > lineTotal
    const suffix = isMonthly ? '/mo' : ''

    return (
        <div className="summary-item flex items-center gap-3 py-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden">
                {image ? (
                    <img src={image} alt={title} className="h-full w-full object-contain" />
                ) : (
                    <div className="h-full w-full rounded bg-white" />
                )}
            </div>

            <p className="mb-0 min-w-0 flex-1 truncate text-sm font-semibold text-[var(--text-primary)]">
                {title}
            </p>

            {showStepper ? (
                <div className="shrink-0">
                    <QuantityStepper
                        value={quantity}
                        onDecrease={onDecrease}
                        onIncrease={onIncrease}
                        size="sm"
                    />
                </div>
            ) : (
                <div className="w-[104px] shrink-0" />
            )}

            <div className="w-[88px] shrink-0 text-right">
                {isFree ? (
                    <>
                        {showCompare && (
                            <span className="block text-xs text-[var(--old-price)] line-through">
                                ${lineCompare.toFixed(2)}
                                {suffix}
                            </span>
                        )}
                        <span className="text-sm font-bold text-[var(--primary)]">FREE</span>
                    </>
                ) : (
                    <>
                        {showCompare && (
                            <span className="block text-xs text-[var(--old-price)] line-through">
                                ${lineCompare.toFixed(2)}
                                {suffix}
                            </span>
                        )}
                        <span className="text-sm font-bold text-[var(--primary)]">
                            ${lineTotal.toFixed(2)}
                            {suffix}
                        </span>
                    </>
                )}
            </div>
        </div>
    )
}

export default SummaryItem
