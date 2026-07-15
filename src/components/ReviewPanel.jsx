import toast from 'react-hot-toast'
import SummarySection from './SummarySection'
import SummaryShipping from './SummaryShipping'
import PricingSummary from './PricingSummary'
import { useBundle } from '../hooks/useBundle'
import '../styles/review-panel.css'

const ReviewPanel = () => {
    const {
        summarySections,
        pricing,
        isBundleEmpty,
        getBundle,
        updateQuantity,
        saveSystem,
    } = useBundle()

    const handleDecrease = (item) => {
        updateQuantity(
            item.id,
            item.hasVariants ? item.variantId : null,
            item.quantity - 1
        )
    }

    const handleIncrease = (item) => {
        updateQuantity(
            item.id,
            item.hasVariants ? item.variantId : null,
            item.quantity + 1
        )
    }

    const handleCheckout = () => {
        const bundle = getBundle()
        console.log('Checkout bundle:', bundle)
    }

    const handleSave = () => {
        saveSystem()
        toast.success('Bundle Saved')
    }

    return (
        <section className="review-panel p-4 sm:p-6 lg:p-6 xl:p-8">
            <div className="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)] xl:items-start xl:gap-8">
                <div>
                    <div className="review-panel__header">
                        <h2 className="review-panel__title m-0">Your security system</h2>
                        <p className="review-panel__subtitle mt-2 mb-0">
                            Review your personalized protection system designed to keep what
                            matters most safe.
                        </p>
                    </div>

                    <div className="review-panel__summary">
                        {isBundleEmpty ? (
                            <p className="pricing-summary__empty py-10 text-left">
                                Your bundle is empty
                            </p>
                        ) : (
                            <>
                                {summarySections.map((section, index) => (
                                    <SummarySection
                                        key={section.key}
                                        title={section.label}
                                        items={section.items}
                                        isFirst={index === 0}
                                        onDecrease={handleDecrease}
                                        onIncrease={handleIncrease}
                                    />
                                ))}

                                <SummaryShipping />
                            </>
                        )}
                    </div>
                </div>

                <PricingSummary
                    pricing={pricing}
                    isEmpty={isBundleEmpty}
                    onCheckout={handleCheckout}
                    onSave={handleSave}
                />
            </div>
        </section>
    )
}

export default ReviewPanel
