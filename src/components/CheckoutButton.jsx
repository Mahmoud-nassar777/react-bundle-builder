import clsx from 'clsx'

const CheckoutButton = ({ onClick, disabled = false, children = 'Checkout' }) => {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={clsx(
        'w-full rounded-xl px-6 py-4 text-base font-bold text-white transition-colors',
        disabled
          ? 'cursor-not-allowed bg-[#c7c9d1]'
          : 'bg-[var(--primary)] hover:bg-[var(--primary-hover)]'
      )}
    >
      {children}
    </button>
  )
}

export default CheckoutButton
