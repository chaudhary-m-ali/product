import React from "react";
import { Routes, Route } from "react-router-dom";
import Products from "../components/Products";
import ProductDetail from "../components/ProductDetail";
const App = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Products />}></Route>
        <Route path="/products/:id" element={<ProductDetail />}></Route>
      </Routes>
    </div>
  );
};

export default App;
