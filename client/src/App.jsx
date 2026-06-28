import { useState, useEffect, useCallback } from 'react';
import { AnimatePresence } from 'framer-motion';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { HiOutlinePlus } from 'react-icons/hi';

import TaskStats from './components/TaskStats';
import TaskFilters from './components/TaskFilters';
import TaskCard from './components/TaskCard';
import TaskForm from './components/TaskForm';
import ConfirmModal from './components/ConfirmModal';
import EmptyState from './components/EmptyState';
import Loader from './components/Loader';

import {
  fetchTasks,
  fetchTaskStats,
  createTask,
  updateTask,
  deleteTask,
} from './api/taskApi';

import './index.css';

function App() {
  // State
  const [tasks, setTasks] = useState([]);
  const [stats, setStats] = useState({
    total: 0,
    byStatus: {},
    byPriority: {},
    overdue: 0,
  });
  const [loading, setLoading] = useState(true);
  const [statsLoading, setStatsLoading] = useState(true);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [filters, setFilters] = useState({
    search: '',
    status: 'All',
    priority: 'All',
    sortBy: 'createdAt',
    order: 'desc',
  });

  // Load tasks
  const loadTasks = useCallback(async () => {
    try {
      setLoading(true);
      const params = {};

      if (filters.status !== 'All') params.status = filters.status;
      if (filters.priority !== 'All') params.priority = filters.priority;
      if (filters.search) params.search = filters.search;
      params.sortBy = filters.sortBy;
      params.order = filters.order;

      const response = await fetchTasks(params);
      setTasks(response.data);
    } catch (error) {
      toast.error('Failed to load tasks. Please check your connection.');
      console.error('Error loading tasks:', error);
    } finally {
      setLoading(false);
    }
  }, [filters]);

  // Load stats
  const loadStats = useCallback(async () => {
    try {
      setStatsLoading(true);
      const response = await fetchTaskStats();
      setStats(response.data);
    } catch (error) {
      console.error('Error loading stats:', error);
    } finally {
      setStatsLoading(false);
    }
  }, []);

  // Initial load & reload on filter change (debounced for search)
  useEffect(() => {
    const isSearchChange = filters.search !== '';
    const timer = setTimeout(() => {
      loadTasks();
    }, isSearchChange ? 300 : 0);
    return () => clearTimeout(timer);
  }, [loadTasks]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    loadStats();
  }, [loadStats]);

  // Handlers
  const handleCreateOrUpdate = async (formData, taskId) => {
    try {
      if (taskId) {
        await updateTask(taskId, formData);
        toast.success('✅ Task updated successfully!');
      } else {
        await createTask(formData);
        toast.success('🎉 Task created successfully!');
      }
      setIsFormOpen(false);
      setEditingTask(null);
      loadTasks();
      loadStats();
    } catch (error) {
      const message =
        error.response?.data?.message ||
        error.response?.data?.errors?.[0]?.message ||
        'Something went wrong';
      toast.error(`❌ ${message}`);
      throw error;
    }
  };

  const handleEdit = (task) => {
    setEditingTask(task);
    setIsFormOpen(true);
  };

  const handleDeleteClick = (task) => {
    setDeleteTarget(task);
  };

  const handleDeleteConfirm = async () => {
    if (!deleteTarget) return;
    try {
      await deleteTask(deleteTarget._id);
      toast.success('🗑️ Task deleted successfully!');
      setDeleteTarget(null);
      loadTasks();
      loadStats();
    } catch (error) {
      toast.error('❌ Failed to delete task');
    }
  };

  const handleStatusChange = async (taskId, newStatus) => {
    try {
      await updateTask(taskId, { status: newStatus });
      toast.info(`📋 Status changed to "${newStatus}"`);
      loadTasks();
      loadStats();
    } catch (error) {
      toast.error('❌ Failed to update status');
    }
  };

  const handleOpenCreate = () => {
    setEditingTask(null);
    setIsFormOpen(true);
  };

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
  };

  return (
    <div className="app">
      {/* Header */}
      <header className="app-header">
        <h1>Task Tracker</h1>
        <p>Organize, prioritize, and track your tasks with ease</p>
        <div className="header-actions">
          <button
            className="btn btn-primary"
            onClick={handleOpenCreate}
            id="create-task-btn"
          >
            <HiOutlinePlus />
            Add New Task
          </button>
        </div>
      </header>

      {/* Stats Dashboard */}
      <TaskStats stats={stats} loading={statsLoading} />

      {/* Filters */}
      <TaskFilters filters={filters} onFilterChange={handleFilterChange} />

      {/* Task List */}
      <div className="task-list-header">
        <span className="task-count">
          Showing <span>{tasks.length}</span> task{tasks.length !== 1 ? 's' : ''}
        </span>
      </div>

      {loading ? (
        <Loader />
      ) : tasks.length === 0 ? (
        filters.search || filters.status !== 'All' || filters.priority !== 'All' ? (
          <div className="empty-state">
            <div className="empty-state-icon">🔍</div>
            <h3>No matching tasks</h3>
            <p>Try adjusting your filters or search query.</p>
          </div>
        ) : (
          <EmptyState onCreateClick={handleOpenCreate} />
        )
      ) : (
        <div className="task-list">
          <AnimatePresence mode="popLayout">
            {tasks.map((task) => (
              <TaskCard
                key={task._id}
                task={task}
                onEdit={handleEdit}
                onDelete={handleDeleteClick}
                onStatusChange={handleStatusChange}
              />
            ))}
          </AnimatePresence>
        </div>
      )}

      {/* Task Form Modal */}
      <TaskForm
        isOpen={isFormOpen}
        onClose={() => {
          setIsFormOpen(false);
          setEditingTask(null);
        }}
        onSubmit={handleCreateOrUpdate}
        editTask={editingTask}
      />

      {/* Delete Confirmation Modal */}
      <ConfirmModal
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDeleteConfirm}
        title="Delete Task"
        message={`Are you sure you want to delete "${deleteTarget?.title}"? This action cannot be undone.`}
      />

      {/* Toast Notifications */}
      <ToastContainer
        position="bottom-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="dark"
      />
    </div>
  );
}

export default App;
