import SummaryItem from './SummaryItem'

const SummarySection = ({ title, items, onDecrease, onIncrease, isFirst = false }) => {
  if (!items?.length) return null

  return (
    <div
      className={`summary-section ${isFirst ? '' : 'border-t border-[var(--border)] pt-4 mt-4'}`}
    >
      <h3 className="summary-section__title">{title}</h3>

      <div>
        {items.map((item) => (
          <SummaryItem
            key={item.id}
            title={item.title}
            image={item.image}
            price={item.price}
            comparePrice={item.comparePrice}
            quantity={item.quantity}
            isFree={item.isFree}
            isMonthly={item.isMonthly}
            showStepper={item.showStepper}
            onDecrease={() => onDecrease(item)}
            onIncrease={() => onIncrease(item)}
          />
        ))}
      </div>
    </div>
  )
}

export default SummarySection
