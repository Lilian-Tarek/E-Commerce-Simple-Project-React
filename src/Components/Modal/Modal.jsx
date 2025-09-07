import { useNavigate } from "react-router-dom";
import {
  useContext
  
 } from "react";
import { productContext } from "../../Context";
export default function Modal() {
  const { addToCart, modal, setOpenModal,Openmodal } = useContext(productContext);

  const navigate = useNavigate();

  const handleGoToCart = () => {
    addToCart(modal.id); // ضيف المنتج
    setOpenModal(false);
    navigate("/cart"); // روح للكارت
  };

  return (
    <>
      {Openmodal && (
        <div className="modal show d-block" tabIndex="-1">
          <div className="modal-dialog modal-dialog-centered modal-dialog-scrollable">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">{modal.title}</h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setOpenModal(false)}
                ></button>
              </div>
              <div className="modal-body">
                <img src={modal.img} alt={modal.title} />
              </div>
              <div className="modal-footer">
                {modal.inCart ? (
                  <button className="btn btn-secondary text-center" disabled>
                    In Cart
                  </button>
                ) : (
                  <button
                    className="btn btn-success text-center"
                    onClick={handleGoToCart}
                  >
                    Cart
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
