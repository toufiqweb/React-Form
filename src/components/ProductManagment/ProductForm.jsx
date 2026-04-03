import React, { useState } from "react";

const ProductForm = ({ products, setProducts }) => {
    const [error, setError] = useState("");
    const handlerFormSubmit = (e) => {
        e.preventDefault();


    const name = e.target.name.value;
    const price = e.target.price.value;
    const quantity = e.target.quantity.value;

    // console.log(name, price, quantity);

    if (name.length === 0) {
      setError("please provide a Product name");
      return;
    } else if (price.length === 0) {
      setError("Please enter a price");
      return;
    } else if (price < 0) {
      setError("price can not be negative");
      return;
    } else if (quantity.length === 0) {
      setError("Please enter a quantity");
      return;
    } else if (quantity < 0) {
      setError("quantity can not be negative");
      return;
    }else{
        setError("")
    }
    const newProduct = {
      name,
      price,
      quantity,
    };
    console.log(newProduct);

    setProducts([...products, newProduct]);
  };

  return (
    <div>
      <form onSubmit={handlerFormSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Name"
          className="p-2 rounded-lg border-pink-500 border mt-6"
        />
        <br />
        <input
          type="text"
          name="price"
          placeholder="Price"
          className="p-2 rounded-lg border-pink-500 border mt-6"
        />
        <br />
        <input
          type="text"
          name="quantity"
          placeholder="Quantity"
          className="p-2 rounded-lg border-pink-500 border mt-6"
        />
        <br />
        <input
          type="submit"
          value="Submit"
          className="p-2 rounded-lg bg-pink-500 border mt-6 to-white"
        />
      </form>
      <p className="text-red-500"><small>{error}</small></p>
    </div>
  );
};

export default ProductForm;
