import React, { createContext, useState,useEffect } from 'react'
import { storeProducts ,detailProduct } from './data';
 export const productContext = createContext();
export default function Context(props) {
  const [products, setProducts] = useState([...storeProducts]);
  const [detailpro, setDetailpro] = useState(detailProduct);
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem("cart");
    return savedCart ? JSON.parse(savedCart) : [];
  });
  // const [InCart, setInCart] = useState(() => {
  //   const InCart = localStorage.getItem("Incart");
  //   return InCart ? JSON.parse(InCart) : [];
  // });
  const [Openmodal, setOpenModal] = useState(false);
  const [modal, setModal] = useState(detailProduct);
  const getItem = (id) => {
    return products.find((item) => item.id == id);
    
}
  const addToCart = (id) => {

    console.log(`added id: ${id}`);
    const product=getItem(id);
    setCart([...cart, product]);
    product.inCart = true;
    product.count = 1;
    product.total = product.price;
  }
  const openthemodal = (id) => {
    const product = getItem(id);
    setOpenModal(true);
    return (setModal(product));
    
  }
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);
useEffect(() => {
  const updatedProducts = products.map((product) => {
    const inCart = cart.find((item) => item.id === product.id);
    return { ...product, inCart: !!inCart };
  });
  setProducts(updatedProducts);
}, [cart]);

  return (
    <productContext.Provider value={{ products, detailpro, setProducts, setDetailpro,addToCart,getItem,cart,setCart,Openmodal,setOpenModal,modal,setModal,openthemodal }}>
      {props.children}
    </productContext.Provider>
  )
}
