function SkillCategoryFilter({ filters, activeFilter, onFilterChange }) {
  return (
    <div className="skill-filter" aria-label="Filter technologies by category">
      {filters.map((filter) => (
        <button
          className={`skill-filter-button${activeFilter === filter.id ? ' is-active' : ''}`}
          type="button"
          aria-pressed={activeFilter === filter.id}
          key={filter.id}
          onClick={() => onFilterChange(filter.id)}
        >
          {filter.label}
        </button>
      ))}
    </div>
  )
}

export default SkillCategoryFilter
