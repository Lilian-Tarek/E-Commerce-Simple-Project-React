import React from 'react'
import { useContext } from 'react';
import { productContext } from '../../Context';
import { Link } from 'react-router-dom';
export default function Details() {
        const { products, setProducts, detailpro, setDetailpro,addToCart,openthemodal } =
    useContext(productContext);
  
  return (
    <div className="container">
      <h1 className="p-5 text-center">{detailpro.title}</h1>
      <div className="row">
        <div className="col-lg-4 p-5">
          <img src={detailpro.img} className='w-100' />
        </div>
        <div className="col-lg-8 p-5">
          <h3 className="fw-bold">Model: {detailpro.title}</h3>
          <h4 className="fs-italic my-3">Made By: {detailpro.company}</h4>
          <h5>Price: ${detailpro.price}</h5>
          <p className="text-secondary fs-4"> {detailpro.info}</p>
          <div className="buttons d-flex gap-2">

            {detailpro.inCart ? (
              <button className="btn btn-secondary text-center" disabled>
                In Cart
              </button>
            ) : (
              <Link className="btn btn-success text-center" to="/cart"
                  onClick={() => {
                    addToCart(detailpro.id);
                    openthemodal(detailpro.id);
                  }
                  }>
                          Cart
                        </Link>
                      )}
            <Link to="/" className='btn btn-primary'> Back To Products</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
