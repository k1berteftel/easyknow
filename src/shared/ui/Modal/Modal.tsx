import React from 'react';
import './Modal.css'; // Опционально: стили
import img1 from "../../../../public/assets/_Percentage_Sign0000.png"
import img2 from "../../../../public/assets/_Pound_Sign0000 (1).png"
interface ModalProps {

  children: React.ReactNode;
}

const Modal: React.FC<ModalProps> = ({ children }) => {


  return (
    <div className="modal-overlay" >
      <img className='modal-img' src={img2} alt="modal" />
      <img className='modal-img-2' src={img1} alt="modal" />
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        {children}
      </div>
    </div>
  );
};

export default Modal;