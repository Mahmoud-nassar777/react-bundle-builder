import { HiChevronDown, HiChevronUp } from 'react-icons/hi2'
import clsx from 'clsx'
import '../styles/accordion.css'

const TOTAL_STEPS = 4

const Accordion = ({
  step,
  title,
  icon,
  selected = 0,
  isOpen = false,
  children,
  onToggle,
}) => {
  return (
    <section
      className={clsx(
        'accordion overflow-hidden rounded-[var(--radius)] border border-[var(--border)] bg-[var(--bg-card)]',
        isOpen && 'shadow-[var(--shadow-sm)]'
      )}
    >
      <button
        type="button"
        onClick={onToggle}
        className="accordion__header flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-[var(--bg-section)]"
        aria-expanded={isOpen}
      >
        <div className="min-w-0">
          <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-[var(--text-secondary)]">
            Step {step} of {TOTAL_STEPS}
          </p>
          <div className="flex items-center gap-2">
            {icon && (
              <span className="flex h-6 w-6 shrink-0 items-center justify-center text-[var(--primary)]">
                {icon}
              </span>
            )}
            <h2 className="m-0 text-lg font-bold text-[var(--text-primary)] md:text-xl">
              {title}
            </h2>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-3">
          {selected > 0 && (
            <span className="text-sm font-semibold text-[var(--primary)]">
              {selected} selected
            </span>
          )}
          <span
            className="flex h-8 w-8 items-center justify-center text-[var(--text-secondary)]"
            aria-hidden="true"
          >
            {isOpen ? (
              <HiChevronUp className="h-5 w-5" />
            ) : (
              <HiChevronDown className="h-5 w-5" />
            )}
          </span>
        </div>
      </button>

      {isOpen && children != null && (
        <div className="accordion__body border-t border-[var(--border)] px-5 py-5">
          {children}
        </div>
      )}
    </section>
  )
}

export default Accordion
