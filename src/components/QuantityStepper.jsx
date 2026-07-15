import { HiMinus, HiPlus } from 'react-icons/hi2'
import clsx from 'clsx'

const QuantityStepper = ({
    value = 0,
    onDecrease,
    onIncrease,
    min = 0,
    size = 'md',
}) => {
    const isMin = value <= min

    return (
        <div
            className={clsx(
                'inline-flex items-center rounded-lg border border-[var(--border)] bg-white',
                size === 'sm' ? 'h-8' : 'h-10'
            )}
        >
            <button
                type="button"
                onClick={onDecrease}
                disabled={isMin}
                className={clsx(
                    'flex items-center justify-center text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)] disabled:cursor-not-allowed disabled:opacity-40',
                    size === 'sm' ? 'h-8 w-8' : 'h-10 w-10'
                )}
                aria-label="Decrease quantity"
            >
                <HiMinus className={size === 'sm' ? 'h-3.5 w-3.5' : 'h-4 w-4'} />
            </button>

            <span
                className={clsx(
                    'min-w-[2rem] text-center font-semibold text-[var(--text-primary)]',
                    size === 'sm' ? 'text-sm' : 'text-base'
                )}
            >
                {value}
            </span>

            <button
                type="button"
                onClick={onIncrease}
                className={clsx(
                    'flex items-center justify-center text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]',
                    size === 'sm' ? 'h-8 w-8' : 'h-10 w-10'
                )}
                aria-label="Increase quantity"
            >
                <HiPlus className={size === 'sm' ? 'h-3.5 w-3.5' : 'h-4 w-4'} />
            </button>
        </div>
    )
}

export default QuantityStepper
