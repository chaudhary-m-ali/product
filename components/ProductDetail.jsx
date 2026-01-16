import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
const ProductDetail = () => {
  const [error, setError] = useState("");
  const [product, setProduct] = useState(null);
  const { id } = useParams();
  const getProduct = async () => {
    try {
      const API = `https://fakestoreapi.com/products/${id}`;
      const response = await axios.get(API);
      console.log("response:", response);
      setProduct(response.data);
    } catch (error) {
      setError("Failed to load");
      console.error("error:", error);
    }
  };
  useEffect(() => {
    getProduct();
  }, [id]);
  if (error) return <h1>{error}</h1>;
  if (!product) return <p>loading</p>;

  return (
    <div className="flex flex-col justify-center items-center gap-10 text-center border-2 rounded-2xl px-5 sm:px-10 my-10 mx-auto">
      <h1 className="text-[36px]">{product.title}</h1>
      <img src={product.image} alt={product.title} className="h-50" />
      <p className="text-[20px]">{product.description}</p>
      <h2 className="text-[32px]"> Price:${product.price}</h2>
    </div>
  );
};

export default ProductDetail;
