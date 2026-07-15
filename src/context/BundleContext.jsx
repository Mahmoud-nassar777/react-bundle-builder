import { createContext, useContext, useEffect, useMemo, useReducer } from 'react'
import productsData from '../data/products.json'
import { saveBundleToStorage, loadBundleFromStorage } from '../utils/storage'

export const BundleContext = createContext(null)

export const ACTION_TYPES = {
    SET_VARIANT: 'SET_VARIANT',
    UPDATE_QUANTITY: 'UPDATE_QUANTITY',
    NEXT_STEP: 'NEXT_STEP',
    SET_OPEN_STEP: 'SET_OPEN_STEP',
    SAVE_SYSTEM: 'SAVE_SYSTEM',
    LOAD_SYSTEM: 'LOAD_SYSTEM',
}

function buildInitialSelections(catalog) {
    const selections = {}

    Object.values(catalog).flat().forEach((product) => {
        selections[product.id] = {
            selectedVariant: product.variants?.[0]?.id ?? null,
            variants: (product.variants ?? []).map((variant) => ({ ...variant })),
            quantity: product.quantity ?? 0,
        }
    })

    return selections
}

export const initialState = {
    catalog: productsData,
    selections: buildInitialSelections(productsData),
    openStep: 1,
    savedAt: null,
}

function bundleReducer(state, action) {
    switch (action.type) {
        case ACTION_TYPES.SET_VARIANT: {
            const { productId, variantId } = action.payload
            const current = state.selections[productId]
            if (!current) return state

            return {
                ...state,
                selections: {
                    ...state.selections,
                    [productId]: {
                        ...current,
                        selectedVariant: variantId,
                    },
                },
            }
        }

        case ACTION_TYPES.UPDATE_QUANTITY: {
            const { productId, variantId, quantity } = action.payload
            const current = state.selections[productId]
            if (!current) return state

            if (variantId) {
                return {
                    ...state,
                    selections: {
                        ...state.selections,
                        [productId]: {
                            ...current,
                            variants: current.variants.map((variant) =>
                                variant.id === variantId
                                    ? { ...variant, quantity: Math.max(0, quantity) }
                                    : variant
                            ),
                        },
                    },
                }
            }

            return {
                ...state,
                selections: {
                    ...state.selections,
                    [productId]: {
                        ...current,
                        quantity: Math.max(0, quantity),
                    },
                },
            }
        }

        case ACTION_TYPES.NEXT_STEP:
            return {
                ...state,
                openStep: Math.min(action.payload, 4),
            }

        case ACTION_TYPES.SET_OPEN_STEP:
            return {
                ...state,
                openStep: action.payload,
            }

        case ACTION_TYPES.SAVE_SYSTEM: {
            const payload = {
                selections: state.selections,
                openStep: state.openStep,
                savedAt: Date.now(),
            }

            saveBundleToStorage(payload)

            return {
                ...state,
                savedAt: payload.savedAt,
            }
        }

        case ACTION_TYPES.LOAD_SYSTEM: {
            const saved = loadBundleFromStorage()
            if (!saved) return state

            return {
                ...state,
                selections: saved.selections ?? state.selections,
                openStep: saved.openStep ?? state.openStep,
                savedAt: saved.savedAt ?? null,
            }
        }

        default:
            return state
    }
}

export function BundleProvider({ children }) {
    const [state, dispatch] = useReducer(bundleReducer, initialState)

    useEffect(() => {
        dispatch({ type: ACTION_TYPES.LOAD_SYSTEM })
    }, [])

    const value = useMemo(
        () => ({
            state,
            dispatch,
        }),
        [state]
    )

    return (
        <BundleContext.Provider value={value}>{children}</BundleContext.Provider>
    )
}

export function useBundleContext() {
    const context = useContext(BundleContext)

    if (!context) {
        throw new Error('useBundleContext must be used within a BundleProvider')
    }

    return context
}
