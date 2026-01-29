import React, { useState, useEffect } from "react";
import axios from "axios";

const API = process.env.REACT_APP_API_URL;

const Products = () => {
  const [product, setProduct] = useState({ name: "", price: "", quantity: "" });
  const [products, setProducts] = useState([]);

  const fetchProducts = async () => {
    try {
      const res = await axios.get(`${API}/auth/products`);
      setProducts(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const saveProduct = async () => {
    try {
      await axios.post(`${API}/auth/products`, {
        ...product,
        price: Number(product.price),
        quantity: Number(product.quantity),
      });
      alert("Product Saved in DB");
      setProduct({ name: "", price: "", quantity: "" });
      fetchProducts();
    } catch (e) {
      alert(e.response?.data?.message || "Error saving product");
    }
  };

  return (
    <div>
      <h2>Products</h2>

      <input
        placeholder="Enter Product Name"
        value={product.name}
        onChange={(e) => setProduct({ ...product, name: e.target.value })}
      />
      <br />

      <input
        placeholder="Enter Product Price"
        value={product.price}
        onChange={(e) => setProduct({ ...product, price: e.target.value })}
      />
      <br />

      <input
        placeholder="Enter Product Quantity"
        value={product.quantity}
        onChange={(e) => setProduct({ ...product, quantity: e.target.value })}
      />
      <br />

      <button onClick={saveProduct}>Save Product</button>

      <h3>Products List</h3>
      {products.length === 0 ? (
        <p>Products Not Found...</p>
      ) : (
        products.map((p) => (
          <div key={p._id}>
            <p>Name: {p.name}</p>
            <p>Price: {p.price}</p>
            <p>Quantity: {p.quantity}</p>
            <hr />
          </div>
        ))
      )}
    </div>
  );
};

export default Products;
