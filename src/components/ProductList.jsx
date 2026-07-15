import ProductCard from './ProductCard'

const ProductList = ({ products = [] }) => {
    if (!products.length) return null

    return (
        <div className="product-list grid grid-cols-1 justify-items-center gap-4 px-1 pb-1 lg:grid-cols-[repeat(auto-fill,minmax(250px,1fr))] lg:justify-items-stretch">
            {products.map((product) => (
                <div key={product.id} className="w-full max-w-[440px]">
                    <ProductCard product={product} />
                </div>
            ))}
        </div>
    )
}

export default ProductList
