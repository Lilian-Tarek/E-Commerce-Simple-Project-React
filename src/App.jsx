import Navbar from './Components/Navbar/Navbar'
import Products from './Components/Products/Products';
import Product from './Components/Product/Product';
import Details from './Components/Details/Details';
import Cart from './Components/Cart/Cart';
import Default from './Components/Default/Default';
import Modal from './Components/Modal/Modal';
import { Route, Routes } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import './App.css'

function App() {


  return (
 
      <>
        <Navbar />
        <Routes>
          <Route path="/" element={<Products />} />
          <Route path="/details" element={<Details />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="*" element={<Default />} />
        </Routes>
        <Modal />
      </>
  
  );
}

export default App
