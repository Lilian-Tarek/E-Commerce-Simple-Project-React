import React, { useContext } from "react";
import Product from "../Product/Product";
import "./Products.css";
import { useState } from "react";
import { storeProducts} from "../../data.js";
import { productContext } from "../../Context.jsx";
export default function Products() {
const { products, detailpro, setProducts, setDetailpro} =
  useContext(productContext);

  return (
   
      <>
        <div className="container">
          <h1 className="text-center fw-bold fst-italic p-4">Our Products</h1>
          <div className="p-5">
            <div className="row">
              {products.map((product) => (
                <Product key={product.id} product={product} details={detailpro} />
              ))}
            </div>
          </div>
        </div>
      </>
    
  );
}
