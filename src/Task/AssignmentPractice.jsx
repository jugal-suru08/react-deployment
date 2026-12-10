import { useState } from "react";

function AssignmentPractice() {
  const [search, setSearch] = useState("");
  const [newProd, setNewProd] = useState("");
  const [cart, setCart] = useState([]);

  const [products, setProducts] = useState([
    { id: 1, name: "Keyboard", price: 1200 },
    { id: 2, name: "Mouse", price: 600 },
    { id: 3, name: "Monitor", price: 8000 },
  ]);

  const filteredProds = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase()),
  );

  const handleSubmit = (e) => {
    e.preventDefault();

    if (newProd.trim() === "") {
      return;
    }

    setProducts([
      ...products,
      {
        id: products.length + 1,
        name: newProd,
        price: 0,
      },
    ]);
    setNewProd("");
  };

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  const removeFromList = (product) => {
    setProducts(products.filter((item) => item.id !== product.id));
  };

  const totalPrice = cart.reduce((total, item) => total + item.price, 0);

  return (
    <div>
      <h1>Product list</h1>
      {products.map((product) => (
        <div key={product.id}>
          <p>
            {product.name} - {product.price}
          </p>

          <button
            onClick={() => addToCart(product)}
            style={{ marginRight: "10px" }}
          >
            Add To Cart
          </button>
          <button onClick={() => removeFromList(product)}>Remove</button>
        </div>
      ))}
      <br></br>
      <input
        type="text"
        placeholder="Search Products"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {search.trim() !== "" &&
        filteredProds.map((prod) => (
          <p key={prod.id}>
            {prod.name} - ₹{prod.price}
          </p>
        ))}

      <form onSubmit={handleSubmit}>
        <br></br>
        <input
          type="text"
          placeholder="Product Name"
          value={newProd}
          onChange={(e) => setNewProd(e.target.value)}
        />
        <br></br>
        <br></br>
        <button type="submit">Add Product</button>
      </form>

      <h2>My Cart</h2>

      {cart.map((item) => (
        <p>
          {" "}
          {item.name} - ₹{item.price}{" "}
        </p>
      ))}

      <h3>Total Price: ₹{totalPrice}</h3>
    </div>
  );
}

export default AssignmentPractice;
