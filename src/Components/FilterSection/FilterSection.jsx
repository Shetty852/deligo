import { useContext } from 'react';
import { StoreContext } from '../../contaxt/StoreContaxt';
import './FilterSection.css';

const FilterSection = () => {
    const { 
        selectedCuisine, 
        setSelectedCuisine, 
        selectedRating, 
        setSelectedRating,
        clearAllFilters,
        shops 
    } = useContext(StoreContext);

    // Get unique cuisines from restaurants
    const cuisines = ["All", ...new Set(shops.map(shop => shop.cuisine))];
    const ratings = ["All", "4.0", "4.5"];

    // Check if any filter is active
    const hasActiveFilters = selectedCuisine !== "All" || selectedRating !== "All";

    return (
        <div className="filter-section-container">
            <div className="filter-section">
                <div className="filter-group">
                    <label className="filter-label">
                        <i className="fas fa-utensils"></i> Cuisine:
                    </label>
                    <select 
                        value={selectedCuisine} 
                        onChange={(e) => setSelectedCuisine(e.target.value)}
                        className="filter-select"
                    >
                        {cuisines.map(cuisine => (
                            <option key={cuisine} value={cuisine}>
                                {cuisine}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="filter-group">
                    <label className="filter-label">
                        <i className="fas fa-star"></i> Rating:
                    </label>
                    <select 
                        value={selectedRating} 
                        onChange={(e) => setSelectedRating(e.target.value)}
                        className="filter-select"
                    >
                        {ratings.map(rating => (
                            <option key={rating} value={rating}>
                                {rating === "All" ? "All" : `${rating}+`}
                            </option>
                        ))}
                    </select>
                </div>

                {hasActiveFilters && (
                    <button 
                        className="clear-filters-btn" 
                        onClick={clearAllFilters}
                        title="Clear all filters"
                    >
                        <i className="fas fa-times-circle"></i> Clear Filters
                    </button>
                )}
            </div>
        </div>
    );
};

export default FilterSection;
