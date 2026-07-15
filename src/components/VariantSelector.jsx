import clsx from 'clsx'

const VariantSelector = ({ variants = [], selectedVariant, onSelect }) => {
    if (variants.length <= 1) return null

    return (
        <div className="flex flex-wrap gap-2">
            {variants.map((variant) => {
                const isSelected = selectedVariant === variant.id

                return (
                    <button
                        key={variant.id}
                        type="button"
                        onClick={() => onSelect(variant.id)}
                        className={clsx(
                            'inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors',
                            isSelected
                                ? 'border-[var(--border-active)] bg-[var(--primary-light)] text-[var(--primary)]'
                                : 'border-[var(--border)] bg-white text-[var(--text-secondary)] hover:border-[var(--text-light)]'
                        )}
                    >
                        {variant.image ? (
                            <img
                                src={variant.image}
                                alt={variant.label}
                                className="h-4 w-4 rounded-full object-cover"
                            />
                        ) : (
                            <span className="h-4 w-4 rounded-full bg-[var(--bg-section)]" />
                        )}
                        {variant.label}
                    </button>
                )
            })}
        </div>
    )
}

export default VariantSelector
