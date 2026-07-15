import { useCallback, useMemo } from 'react'
import {
  ACTION_TYPES,
  useBundleContext,
} from '../context/BundleContext'
import { calculatePricing } from '../utils/calculateTotal'
import {
  getProductImage,
  getProductQuantity,
  getTotalQuantity,
  mergeProductWithSelection,
} from '../utils/helpers'

const SUMMARY_CATEGORIES = [
  { key: 'cameras', label: 'Cameras' },
  { key: 'sensors', label: 'Sensors' },
  { key: 'accessories', label: 'Accessories' },
  { key: 'plans', label: 'Plan' },
]

const STEP_UNLOCK_MAP = {
  2: 'cameras',
  3: 'plans',
  4: 'sensors',
}

export function useBundle() {
  const { state, dispatch } = useBundleContext()
  const { catalog, selections, openStep, savedAt } = state

  const getProductsByCategory = useCallback(
    (categoryKey) => {
      return (catalog[categoryKey] ?? []).map((product) => {
        const merged = mergeProductWithSelection(product, selections[product.id])
        return {
          ...merged,
          image: getProductImage(product.image),
          quantity: getProductQuantity(product, selections[product.id]),
        }
      })
    },
    [catalog, selections]
  )

  const cameras = useMemo(() => getProductsByCategory('cameras'), [getProductsByCategory])
  const plans = useMemo(() => getProductsByCategory('plans'), [getProductsByCategory])
  const sensors = useMemo(() => getProductsByCategory('sensors'), [getProductsByCategory])
  const accessories = useMemo(
    () => getProductsByCategory('accessories'),
    [getProductsByCategory]
  )

  const pricing = useMemo(
    () => calculatePricing(catalog, selections),
    [catalog, selections]
  )

  const isBundleEmpty = useMemo(() => {
    return Object.values(catalog)
      .flat()
      .every((product) => getProductQuantity(product, selections[product.id]) === 0)
  }, [catalog, selections])

  const summarySections = useMemo(() => {
    return SUMMARY_CATEGORIES.map(({ key, label }) => {
      const items = getProductsByCategory(key)
        .filter((product) => product.quantity > 0)
        .map((product) => ({
          id: product.id,
          title: product.title,
          image: product.image,
          price: product.price,
          comparePrice: product.comparePrice,
          quantity: product.quantity,
          isFree: product.isFree ?? false,
          isMonthly: product.isMonthly ?? false,
          showStepper: key !== 'plans',
          variantId: selections[product.id]?.selectedVariant ?? null,
          hasVariants: product.variants.length > 0,
        }))

      return { key, label, items }
    }).filter((section) => section.items.length > 0)
  }, [getProductsByCategory, selections])

  const getSelectedCount = useCallback(
    (categoryKey) => {
      const products = getProductsByCategory(categoryKey)
      return products.filter((product) => product.quantity > 0).length
    },
    [getProductsByCategory]
  )

  const isStepUnlocked = useCallback(
    (step) => {
      if (step === 1) return true
      const requiredCategory = STEP_UNLOCK_MAP[step]
      if (!requiredCategory) return true
      return getSelectedCount(requiredCategory) > 0
    },
    [getSelectedCount]
  )

  const getBundle = useCallback(() => {
    return {
      selections,
      pricing,
      openStep,
      savedAt,
      items: summarySections.flatMap((section) => section.items),
    }
  }, [selections, pricing, openStep, savedAt, summarySections])

  const setVariant = useCallback(
    (productId, variantId) => {
      dispatch({
        type: ACTION_TYPES.SET_VARIANT,
        payload: { productId, variantId },
      })
    },
    [dispatch]
  )

  const updateQuantity = useCallback(
    (productId, variantId, quantity) => {
      dispatch({
        type: ACTION_TYPES.UPDATE_QUANTITY,
        payload: { productId, variantId, quantity },
      })
    },
    [dispatch]
  )

  const nextStep = useCallback(
    (step) => {
      dispatch({
        type: ACTION_TYPES.NEXT_STEP,
        payload: step,
      })
    },
    [dispatch]
  )

  const setOpenStep = useCallback(
    (step) => {
      dispatch({
        type: ACTION_TYPES.SET_OPEN_STEP,
        payload: step,
      })
    },
    [dispatch]
  )

  const saveSystem = useCallback(() => {
    dispatch({ type: ACTION_TYPES.SAVE_SYSTEM })
  }, [dispatch])

  const loadSystem = useCallback(() => {
    dispatch({ type: ACTION_TYPES.LOAD_SYSTEM })
  }, [dispatch])

  const getProductSelection = useCallback(
    (productId) => selections[productId],
    [selections]
  )

  const getProductTotalQuantity = useCallback(
    (productId) => {
      const selection = selections[productId]
      if (!selection) return 0

      if (selection.variants.length === 0) {
        return selection.quantity ?? 0
      }

      return getTotalQuantity(selection.variants)
    },
    [selections]
  )

  return {
    catalog,
    selections,
    openStep,
    savedAt,
    cameras,
    plans,
    sensors,
    accessories,
    pricing,
    summarySections,
    isBundleEmpty,
    setVariant,
    updateQuantity,
    nextStep,
    setOpenStep,
    saveSystem,
    loadSystem,
    getSelectedCount,
    isStepUnlocked,
    getBundle,
    getProductSelection,
    getProductTotalQuantity,
    getProductsByCategory,
  }
}

export default useBundle
