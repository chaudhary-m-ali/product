import React, { useEffect, useState } from "react";
import axios from "axios";
import ProductDetail from "./ProductDetail";
import { Link } from "react-router-dom";
const Products = () => {
  const [error, setError] = useState("");
  const [product, setProducts] = useState([]);
  const getProducts = async () => {
    try {
      const API = "https://fakestoreapi.com/products";
      const response = await axios.get(API);
      console.log("response:", response);
      setProducts(response.data);
    } catch (error) {
      setError("failed to load data", error);
    }
  };
  useEffect(() => {
    getProducts();
  }, []);

  return (
    <div>
      <h1>Products</h1>
      {error && <p>{error}</p>}
      {product.map((product) => {
        console.log("productid:", product.id);
        return (
          <Link to={`/products/${product.id}`} key={product.id}>
            <h1>{product.title}</h1>
          </Link>
        );
      })}
      ;
    </div>
  );
};

export default Products;
