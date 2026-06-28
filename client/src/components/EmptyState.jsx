import { motion } from 'framer-motion';

const EmptyState = ({ onCreateClick }) => {
  return (
    <motion.div
      className="empty-state"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="empty-state-icon">📋</div>
      <h3>No tasks yet</h3>
      <p>Create your first task to get started and stay organized!</p>
      <button
        className="btn btn-primary"
        onClick={onCreateClick}
        id="empty-create-btn"
      >
        + Create Your First Task
      </button>
    </motion.div>
  );
};

export default EmptyState;
