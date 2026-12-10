import ProductCard from "./ProductCard";
import { useState } from "react";

function ShoppingCart() {
  const products = [
    { id: 1, name: "Laptop", price: 50000 },
    { id: 2, name: "Phone", price: 30000 },
    { id: 3, name: "Mouse", price: 1000 },
  ];

  const [cart , setCart] = useState([])
  const [price , setPrice] = useState("")

  function handleAddTOCart(product) {
    setCart([...cart,product])
  }

  function handlePrice () {
    setPrice(cart.reduce((total , item) => total + item.price , 0))
  }

  return (
    <div>
        <h2>Products</h2>
        {products.map((product)=> (
            <ProductCard
               key={product.id}
               product={product}
               onAddToCart={handleAddTOCart}
               
            />
         ))}

         <button onClick={handlePrice}>Calculate Total Price</button>

        <h2>Cart</h2>
        {cart.map((item) => (
            <div key={item.id}>
                <h3>{item.name}</h3>
                <p>Price : {item.price}</p>
            </div>
        ))}

        <h2>Total Price: {price}</h2>
        
    </div>
  )
}

export default ShoppingCart;