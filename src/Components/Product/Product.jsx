import React, { useContext } from "react";
import "./Product.css";
import { Link } from "react-router-dom";
import { productContext } from "../../Context";
import Modal from "../Modal/Modal";
import PropTypes from "prop-types";

export default function Product({ product }) {
  const { setProducts, setDetailpro,addToCart,openthemodal } = useContext(productContext);

  
  return (
    <div className="p-2 col-lg-3 col-md-6">
      <div className="single-pro p-2 bg-white rounded">
        <Link to="/details" onClick={() => setDetailpro(product)}>
          <img src={product.img} className="w-100" alt={product.title} />
        </Link>

        <div className="p-3 text-center button-div">
          {product.inCart ? (
            <button className="btn btn-secondary text-center" disabled>
              In Cart
            </button>
          ) : (
            <button
              className="btn btn-success text-center"
              to="/cart"
              data-bs-toggle="modal"
              data-bs-target="#productModal"
              onClick={() => {
                // addToCart(product.id);
                openthemodal(product.id);
              }}
            >
              Cart
            </button>
          )}
        </div>

        <div className="d-flex justify-content-between">
          <h5>{product.title}</h5>
          <p className="fw-bold fs-4"> ${product.price}</p>
        </div>
      </div>
    </div>
  );
}

Product.propTypes = {
  product: PropTypes.shape({
    id: PropTypes.number.isRequired,
    img: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    price: PropTypes.number.isRequired,
    inCart: PropTypes.bool.isRequired
  }).isRequired
};
