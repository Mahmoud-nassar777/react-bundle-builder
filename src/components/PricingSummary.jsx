import hassleFreeBadge from '../assets/hassle-free.png'
import CheckoutButton from './CheckoutButton'
import '../styles/review-panel.css'

const PricingSummary = ({
    pricing,
    isEmpty,
    onCheckout,
    onSave,
}) => {
    const { compareSubtotal, total, savings, monthlyPayment } = pricing

    return (
        <div className="pricing-summary flex flex-col gap-5 lg:max-w-auto lg:pt-1">
            <div className="flex items-center gap-4">
                <img
                    src={hassleFreeBadge}
                    alt="100% Wyze satisfaction guarantee"
                    className="h-[120px] w-[120px] shrink-0 object-contain"
                />
                <div>
                    <p className="mb-1 text-sm font-bold leading-snug text-[#1a1f4e]">
                        30-day hassle-free returns
                    </p>
                    <p className="mb-0 text-sm leading-relaxed text-[var(--text-secondary)]">
                        If you&apos;re not totally in love with the product, we will refund you
                        100%.
                    </p>
                </div>
            </div>

            {isEmpty ? (
                <p className="pricing-summary__empty py-6">Your bundle is empty</p>
            ) : (
                <>
                    <div className="flex flex-wrap items-end justify-between gap-3">
                        {monthlyPayment > 0 && (
                            <span className="pricing-summary__financing">
                                as low as ${monthlyPayment.toFixed(2)}/mo
                            </span>
                        )}

                        <div className="ml-auto flex items-end gap-2">
                            {compareSubtotal > total && (
                                <span className="pricing-summary__compare pb-1 line-through">
                                    ${compareSubtotal.toFixed(2)}
                                </span>
                            )}
                            <span className="pricing-summary__total">${total.toFixed(2)}</span>
                        </div>
                    </div>

                    {savings > 0 && (
                        <p className="pricing-summary__savings mb-0">
                            Congrats! You&apos;re saving ${savings.toFixed(2)} on your security
                            bundle!
                        </p>
                    )}
                </>
            )}

            <CheckoutButton onClick={onCheckout} disabled={isEmpty} />

            <button
                type="button"
                onClick={onSave}
                className="text-center text-sm text-[var(--text-secondary)] underline transition-colors hover:text-[var(--text-primary)]"
            >
                Save my system for later
            </button>
        </div>
    )
}

export default PricingSummary
