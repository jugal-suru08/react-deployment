function ProductCard ({product , onAddToCart , }) {
    return (
        <div>
            <h3>{product.name}</h3>
            <p>Price :{product.price}</p>

             <button
                onClick={() => onAddToCart(product)}
            >
                Add To Cart
            </button> 

           

        </div>
    )
}

export default ProductCard;