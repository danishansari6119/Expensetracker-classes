// src/components/common/ConfirmModal.jsx
import React from 'react';
import { AlertTriangle } from 'lucide-react';
import Modal from './Modal.jsx';

export default function ConfirmModal({ isOpen, onClose, onConfirm, message = 'You sure to delete this expense?' }) {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="" width={360}>
      <div className="confirm-modal">
        <div className="confirm-icon">
          <AlertTriangle size={26} />
        </div>
        <h3>Are you sure?</h3>
        <p>{message}</p>
        <div className="modal-actions" style={{ justifyContent: 'center' }}>
          <button className="btn btn-ghost" onClick={onClose}>Cancel</button>
          <button className="btn btn-danger" onClick={() => { onConfirm(); onClose(); }}>
            Delete
          </button>
        </div>
      </div>
    </Modal>
  );
}
