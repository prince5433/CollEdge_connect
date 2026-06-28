import { motion, AnimatePresence } from 'framer-motion';
import { HiOutlineExclamation } from 'react-icons/hi';

const ConfirmModal = ({ isOpen, onClose, onConfirm, title, message }) => {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        className="modal-overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          className="modal confirm-modal"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="modal-body">
            <div className="confirm-icon">
              <HiOutlineExclamation style={{ color: '#e17055' }} />
            </div>
            <h3 className="confirm-title">{title || 'Are you sure?'}</h3>
            <p className="confirm-message">
              {message || 'This action cannot be undone.'}
            </p>
            <div className="confirm-actions">
              <button
                className="btn btn-secondary"
                onClick={onClose}
                id="confirm-cancel-btn"
              >
                Cancel
              </button>
              <button
                className="btn btn-danger"
                onClick={onConfirm}
                id="confirm-delete-btn"
              >
                Delete
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default ConfirmModal;
