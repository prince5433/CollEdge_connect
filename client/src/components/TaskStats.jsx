import { motion } from 'framer-motion';
import { HiOutlineClipboardList, HiOutlineClock, HiOutlineCheckCircle, HiOutlineLightningBolt } from 'react-icons/hi';

const TaskStats = ({ stats, loading }) => {
  if (loading) {
    return (
      <div className="stats-grid">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="skeleton skeleton-stats" />
        ))}
      </div>
    );
  }

  const statCards = [
    {
      label: 'Total Tasks',
      value: stats.total,
      icon: <HiOutlineClipboardList />,
      className: 'total',
    },
    {
      label: 'To Do',
      value: stats.byStatus?.['To Do'] || 0,
      icon: <HiOutlineLightningBolt />,
      className: 'todo',
    },
    {
      label: 'In Progress',
      value: stats.byStatus?.['In Progress'] || 0,
      icon: <HiOutlineClock />,
      className: 'in-progress',
    },
    {
      label: 'Completed',
      value: stats.byStatus?.Done || 0,
      icon: <HiOutlineCheckCircle />,
      className: 'done',
    },
  ];

  return (
    <div className="stats-grid">
      {statCards.map((stat, index) => (
        <motion.div
          key={stat.className}
          className={`stat-card ${stat.className}`}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1, duration: 0.4 }}
        >
          <div className="stat-icon">{stat.icon}</div>
          <motion.div
            className="stat-value"
            key={stat.value}
            initial={{ scale: 1.2 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 300 }}
          >
            {stat.value}
          </motion.div>
          <div className="stat-label">{stat.label}</div>
        </motion.div>
      ))}
    </div>
  );
};

export default TaskStats;
