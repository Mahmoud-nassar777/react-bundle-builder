import { useEffect, useRef } from 'react'
import {
  HiVideoCamera,
  HiShieldCheck,
  HiSignal,
  HiPlusCircle,
} from 'react-icons/hi2'
import Accordion from './Accordion'
import ProductList from './ProductList'
import { useBundle } from '../hooks/useBundle'

const STEPS = [
  {
    step: 1,
    categoryKey: 'cameras',
    title: 'Choose your cameras',
    icon: <HiVideoCamera className="h-5 w-5" />,
    nextLabel: 'Next: Choose your plan',
  },
  {
    step: 2,
    categoryKey: 'plans',
    title: 'Choose your plan',
    icon: <HiShieldCheck className="h-5 w-5" />,
    nextLabel: 'Next: Choose your sensors',
  },
  {
    step: 3,
    categoryKey: 'sensors',
    title: 'Choose your sensors',
    icon: <HiSignal className="h-5 w-5" />,
    nextLabel: 'Next: Add extra protection',
  },
  {
    step: 4,
    categoryKey: 'accessories',
    title: 'Add extra protection',
    icon: <HiPlusCircle className="h-5 w-5" />,
    nextLabel: null,
  },
]

const STEP_UNLOCK_MAP = {
  2: 'cameras',
  3: 'plans',
  4: 'sensors',
}

const Builder = () => {
  const {
    openStep,
    setOpenStep,
    nextStep,
    cameras,
    plans,
    sensors,
    accessories,
    getSelectedCount,
    isStepUnlocked,
  } = useBundle()

  const prevCameraCount = useRef(getSelectedCount('cameras'))

  useEffect(() => {
    const cameraCount = getSelectedCount('cameras')

    if (prevCameraCount.current === 0 && cameraCount > 0) {
      nextStep(2)
    }

    prevCameraCount.current = cameraCount
  }, [cameras, getSelectedCount, nextStep])

  useEffect(() => {
    if (openStep && !isStepUnlocked(openStep)) {
      for (let step = openStep - 1; step >= 1; step -= 1) {
        if (isStepUnlocked(step)) {
          setOpenStep(step)
          return
        }
      }
      setOpenStep(1)
    }
  }, [openStep, cameras, plans, sensors, isStepUnlocked, setOpenStep])

  const productsByStep = {
    cameras,
    plans,
    sensors,
    accessories,
  }

  const handleToggle = (step) => {
    if (!isStepUnlocked(step)) return
    setOpenStep(openStep === step ? null : step)
  }

  return (
    <div className="flex flex-col gap-3">
      {STEPS.map((item) => {
        const isOpen = openStep === item.step
        const products = productsByStep[item.categoryKey] ?? []
        const disabled = !isStepUnlocked(item.step)
        const requiredCategory = STEP_UNLOCK_MAP[item.step]

        return (
          <Accordion
            key={item.step}
            step={item.step}
            title={item.title}
            icon={item.icon}
            selected={getSelectedCount(item.categoryKey)}
            isOpen={isOpen}
            isDisabled={disabled}
            onToggle={() => handleToggle(item.step)}
          >
            <div className="flex flex-col gap-6">
              {disabled && requiredCategory && (
                <p className="mb-0 rounded-lg bg-[var(--bg-section)] px-4 py-3 text-sm text-[var(--text-secondary)]">
                  Complete{' '}
                  <span className="font-semibold capitalize">{requiredCategory}</span>{' '}
                  first to unlock this step.
                </p>
              )}

              {products.length > 0 ? (
                <ProductList products={products} />
              ) : (
                <div className="rounded-lg border border-dashed border-[var(--border)] bg-[var(--bg-section)] px-4 py-10 text-center text-sm text-[var(--text-secondary)]">
                  Content placeholder
                </div>
              )}

              {item.nextLabel && (
                <div className="flex justify-center">
                  <button
                    type="button"
                    onClick={() => nextStep(item.step + 1)}
                    disabled={getSelectedCount(item.categoryKey) === 0}
                    className="rounded-lg border-2 border-[var(--primary)] bg-white px-8 py-3 text-sm font-semibold text-[var(--primary)] transition-colors hover:bg-[var(--primary-light)] disabled:cursor-not-allowed disabled:border-[var(--border)] disabled:text-[var(--text-light)] disabled:hover:bg-white"
                  >
                    {item.nextLabel}
                  </button>
                </div>
              )}
            </div>
          </Accordion>
        )
      })}
    </div>
  )
}

export default Builder
