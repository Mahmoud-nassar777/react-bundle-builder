const assetImages = import.meta.glob('../assets/**/*.{png,jpg,jpeg,svg,webp}', {
    eager: true,
    import: 'default',
})

function resolveAsset(filename) {
    if (!filename) return ''

    const directKey = `../assets/${filename}`
    if (assetImages[directKey]) return assetImages[directKey]

    const nestedKey = `../assets/images/${filename}`
    if (assetImages[nestedKey]) return assetImages[nestedKey]

    const colorKey = `../assets/images/colors/${filename.replace(/^colors\//, '')}`
    if (assetImages[colorKey]) return assetImages[colorKey]

    return ''
}

export function getProductImage(filename) {
    return resolveAsset(filename)
}

export function getColorImage(filename) {
    if (!filename) return ''
    return resolveAsset(filename.replace(/^colors\//, ''))
}

export function getTotalQuantity(variants = []) {
    return variants.reduce((sum, variant) => sum + (variant.quantity ?? 0), 0)
}

export function countSelectedProducts(products = []) {
    return products.filter((product) => getTotalQuantity(product.variants) > 0).length
}

export function mergeProductWithSelection(product, selection) {
    if (!selection) return product

    return {
        ...product,
        selectedVariant: selection.selectedVariant,
        variants: product.variants.map((variant) => {
            const selectedVariant = selection.variants.find((item) => item.id === variant.id)
            return {
                ...variant,
                quantity: selectedVariant?.quantity ?? 0,
                image: getColorImage(variant.image),
            }
        }),
    }
}

export function getProductQuantity(product, selection) {
    if (!selection) return 0

    if (product.variants?.length > 0) {
        return getTotalQuantity(selection.variants)
    }

    return selection.quantity ?? 0
}
