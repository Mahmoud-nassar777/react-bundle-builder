import clsx from 'clsx'

const Badge = ({ text, className }) => {
    if (!text) return null

    return (
        <span
            className={clsx(
                'inline-block rounded-full bg-[var(--badge-bg)] px-2.5 py-1 text-xs font-bold text-[var(--badge-text)]',
                className
            )}
        >
            {text}
        </span>
    )
}

export default Badge
