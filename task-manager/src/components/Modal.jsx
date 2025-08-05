import React from 'react';
import './styles/Modal.css'; // style modal separately

function Modal({ isOpen, onClose, children }) {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal">
        <button className="close-btn" onClick={onClose}>×</button>
        <div>{children}</div>
      </div>
    </div>
  );
}

export default Modal;
