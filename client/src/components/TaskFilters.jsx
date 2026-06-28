import { HiOutlineSearch } from 'react-icons/hi';

const TaskFilters = ({ filters, onFilterChange }) => {
  const handleChange = (field, value) => {
    onFilterChange({ ...filters, [field]: value });
  };

  return (
    <div className="filters-section">
      <div className="filters-row">
        <div className="search-input-wrapper">
          <HiOutlineSearch className="search-icon" />
          <input
            id="search-input"
            type="text"
            className="search-input"
            placeholder="Search tasks by title or description..."
            value={filters.search}
            onChange={(e) => handleChange('search', e.target.value)}
          />
        </div>

        <select
          id="filter-status"
          className="filter-select"
          value={filters.status}
          onChange={(e) => handleChange('status', e.target.value)}
        >
          <option value="All">All Status</option>
          <option value="To Do">To Do</option>
          <option value="In Progress">In Progress</option>
          <option value="Done">Done</option>
        </select>

        <select
          id="filter-priority"
          className="filter-select"
          value={filters.priority}
          onChange={(e) => handleChange('priority', e.target.value)}
        >
          <option value="All">All Priority</option>
          <option value="High">High</option>
          <option value="Medium">Medium</option>
          <option value="Low">Low</option>
        </select>

        <select
          id="filter-sort"
          className="filter-select"
          value={`${filters.sortBy}-${filters.order}`}
          onChange={(e) => {
            const [sortBy, order] = e.target.value.split('-');
            onFilterChange({ ...filters, sortBy, order });
          }}
        >
          <option value="createdAt-desc">Newest First</option>
          <option value="createdAt-asc">Oldest First</option>
          <option value="priority-desc">Priority: High → Low</option>
          <option value="priority-asc">Priority: Low → High</option>
          <option value="title-asc">Title: A → Z</option>
          <option value="title-desc">Title: Z → A</option>
          <option value="dueDate-asc">Due Date: Earliest</option>
          <option value="dueDate-desc">Due Date: Latest</option>
        </select>
      </div>
    </div>
  );
};

export default TaskFilters;
