import React from 'react';
import { Search } from 'lucide-react';

function FilterBar({ searchTerm, onSearchChange, filterPriority, onFilterChange, sortBy, onSortChange }) {
  return (
    <div className="filter-bar">
      <div className="search-container">
        <Search size={18} className="search-icon" />
        <input
          type="text"
          className="search-input"
          placeholder="Search tasks..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>

      <select
        className="filter-select"
        value={filterPriority}
        onChange={(e) => onFilterChange(e.target.value)}
      >
        <option value="all">All Priorities</option>
        <option value="high">High Priority</option>
        <option value="medium">Medium Priority</option>
        <option value="low">Low Priority</option>
      </select>

      <select
        className="filter-select"
        value={sortBy}
        onChange={(e) => onSortChange(e.target.value)}
      >
        <option value="date">Sort by Date</option>
        <option value="priority">Sort by Priority</option>
        <option value="dueDate">Sort by Due Date</option>
      </select>
    </div>
  );
}

export default FilterBar;