import React, { useState } from 'react'
import { useContext } from 'react';
import { productContext } from '../../Context';


import './Cart.css'
export default function Cart() {
    const {
      products,
      detailpro,
      setProducts,
      setDetailpro,
      addToCart,
      getItem,
      cart,
      setCart
  } = useContext(productContext);
 
  const clearAll = () => {
    setCart([]);
  }
  
  const totalPrice = cart.reduce((sum, item) => sum + item.total, 0);
  return cart.length == 0 ? (
    <h1 className="fw-bold text-center p-5">Cart is Empty</h1>
  ) : (
    <div className="cart">
      <h1 className="fw-bold text-center p-3">Our Products</h1>
      <div className="overflow-x-auto">
        <table className="table text-center w-100">
          <thead>
            <tr className="fw-bol">
              <th scope="col">Product's Id</th>
              <th scope="col">Product Name</th>
              <th scope="col">Product Price</th>
              <th scope="col">Product Photo</th>
              <th scope="col">Product Quantity</th>
              <th scope="col">Product Total Price</th>
              <th scope="col">Delete</th>
            </tr>
          </thead>
          <tbody>
            {cart.map((item) => {
              item.total = item.price * item.count;
              return (
                <tr key={item.id}>
                  <th scope="row">{item.id}</th>
                  <td>{item.title}</td>
                  <td>${item.price}</td>
                  <td>
                    <img src={item.img} />
                  </td>
                  <td>
                    <div className="d-flex justify-content-center">
                      <button
                        className="btn fw-bold btn-success"
                        onClick={() =>
                          setCart(
                            cart.map((p) =>
                              p.id === item.id
                                ? { ...p, count: p.count + 1 }
                                : p
                            )
                          )
                        }
                      >
                        +
                      </button>

                      <div className="d-inline-block p-2">{item.count}</div>

                      <button
                        className="btn fw-bold btn-dark"
                        onClick={() =>
                          setCart(
                            cart.map((p) =>
                              p.id === item.id && p.count > 1
                                ? { ...p, count: p.count - 1 }
                                : p
                            )
                          )
                        }
                      >
                        -
                      </button>
                    </div>
                  </td>

                  <td className="totalvalue">${item.total}</td>
                  <td>
                    <button
                      className="btn btn-danger"
                      onClick={() =>
                        setCart(cart.filter((p) => p.id !== item.id))
                      }
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <div className="total text-center p-5 fw-bold fs-2 d-flex flex-column gap-2 justify-content-center align-items-center">
        Total Price: ${totalPrice}
        <button className="btn btn-outline-danger" onClick={clearAll}>
          Clear All Cart
        </button>
      </div>

     
    </div>
  );
}
