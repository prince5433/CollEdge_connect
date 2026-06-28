import { motion } from 'framer-motion';
import { HiOutlinePencil, HiOutlineTrash, HiOutlineCalendar } from 'react-icons/hi';

const statusFlow = ['To Do', 'In Progress', 'Done'];

const getStatusBadgeClass = (status) => {
  switch (status) {
    case 'To Do': return 'badge-todo';
    case 'In Progress': return 'badge-in-progress';
    case 'Done': return 'badge-done';
    default: return '';
  }
};

const getPriorityBadgeClass = (priority) => {
  switch (priority) {
    case 'High': return 'badge-priority-high';
    case 'Medium': return 'badge-priority-medium';
    case 'Low': return 'badge-priority-low';
    default: return '';
  }
};

const formatDate = (dateStr) => {
  if (!dateStr) return null;
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
};

const isOverdue = (dateStr, status) => {
  if (!dateStr || status === 'Done') return false;
  return new Date(dateStr) < new Date();
};

const TaskCard = ({ task, onEdit, onDelete, onStatusChange }) => {
  const overdue = isOverdue(task.dueDate, task.status);

  const handleStatusClick = () => {
    const currentIndex = statusFlow.indexOf(task.status);
    const nextStatus = statusFlow[(currentIndex + 1) % statusFlow.length];
    onStatusChange(task._id, nextStatus);
  };

  return (
    <motion.div
      className={`task-card priority-${task.priority.toLowerCase()}`}
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -100, transition: { duration: 0.3 } }}
      whileHover={{ scale: 1.005 }}
      transition={{ duration: 0.3 }}
    >
      <div className="task-card-top">
        <div className="task-card-info">
          <h3 className="task-title">{task.title}</h3>
          {task.description && (
            <p className="task-description">{task.description}</p>
          )}
        </div>

        <div className="task-card-actions">
          <button
            className="btn-icon edit"
            onClick={() => onEdit(task)}
            title="Edit Task"
            id={`edit-task-${task._id}`}
          >
            <HiOutlinePencil />
          </button>
          <button
            className="btn-icon delete"
            onClick={() => onDelete(task)}
            title="Delete Task"
            id={`delete-task-${task._id}`}
          >
            <HiOutlineTrash />
          </button>
        </div>
      </div>

      <div className="task-card-bottom">
        <span
          className={`badge badge-status ${getStatusBadgeClass(task.status)}`}
          onClick={handleStatusClick}
          title="Click to change status"
          id={`status-badge-${task._id}`}
        >
          {task.status}
        </span>

        <span className={`badge badge-priority ${getPriorityBadgeClass(task.priority)}`}>
          {task.priority}
        </span>

        {overdue && (
          <span className="badge badge-overdue">⚠ Overdue</span>
        )}

        {task.tags?.map((tag, i) => (
          <span key={i} className="badge badge-tag">
            {tag}
          </span>
        ))}

        {task.dueDate && (
          <span className={`task-due-date ${overdue ? 'overdue' : ''}`}>
            <HiOutlineCalendar />
            {formatDate(task.dueDate)}
          </span>
        )}
      </div>
    </motion.div>
  );
};

export default TaskCard;
