import React from 'react';

const FilterSortControls = ({ selectedCategory, onCategoryChange, sortBy, onSortChange }) => {
  const categories = ["All", "Electronics", "Clothing", "Home & Garden", "Furniture", "Sports", "Accessories"];

  return (
    <div className="controls">
      <select
        className="filter-select"
        value={selectedCategory}
        onChange={(e) => onCategoryChange(e.target.value)}
      >
        {categories.map(category => (
          <option key={category} value={category}>
            {category}
          </option>
        ))}
      </select>

      <select
        className="sort-select"
        value={sortBy}
        onChange={(e) => onSortChange(e.target.value)}
      >
        <option value="name-asc">Name </option>
        <option value="price-asc">Price (Low to High)</option>
        <option value="price-desc">Price (High to Low)</option>
        <option value="rating-desc">Rating (High to Low)</option>
        <option value="rating-asc">Rating (Low to High)</option>
      </select>
    </div>
  );
};

export default FilterSortControls;