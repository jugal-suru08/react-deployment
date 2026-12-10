import {useState} from "react";

function ProductForm() {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [quantity, setQuantity] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const product = {
        name: name,
        price: price,
        quantity: quantity
    };

    console.log(product);
};


return (
  <div>
    <input
      type="text"
      placeholder="Enter product name"
      value={name}
      onChange={(e) => setName(e.target.value)}
    />
    <input
    type = "number"
    placeholder = "Enter product price"
    value = {price}
    onChange = {(e) => setPrice(e.target.value)}
    />
    return (
    <div>
        <input
            type="text"
            placeholder="Enter product name"
            value={name}
            onChange={(e) => setName(e.target.value)}
        />

        <input
            type="number"
            placeholder="Enter price"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
        />

        <input
            type="number"
            placeholder="Enter quantity"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
        />
    </div>
);
  </div>
);
}