import { getProductQuantity } from './helpers'

export function calculatePricing(catalog, selections) {
    let subtotal = 0
    let compareSubtotal = 0

    Object.values(catalog).flat().forEach((product) => {
        const selection = selections[product.id]
        const quantity = getProductQuantity(product, selection)

        if (quantity <= 0) return

        subtotal += product.price * quantity

        const compareUnit =
            product.comparePrice > 0 ? product.comparePrice : product.price
        compareSubtotal += compareUnit * quantity
    })

    const shipping = 0
    const shippingCompare = 5.99
    const savings = Math.max(0, compareSubtotal + shippingCompare - subtotal - shipping)
    const total = subtotal + shipping
    const monthlyPayment = total > 0 ? total / 10 : 0

    return {
        subtotal,
        compareSubtotal: compareSubtotal + shippingCompare,
        shipping,
        shippingCompare,
        savings,
        total,
        monthlyPayment,
    }
}
