import React, { useContext } from 'react';
import { StoreContext } from '../../contaxt/StoreContaxt';
import './SearchBar.css';

const SearchBar = () => {
    const { searchQuery, setSearchQuery } = useContext(StoreContext);

    return (
        <div className="search-bar-container">
            <div className="search-bar">
                <input
                    type="text"
                    placeholder="Search for restaurants, cuisines..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="search-input"
                />
                <i className="fas fa-search search-icon"></i>
            </div>
        </div>
    );
};

export default SearchBar;
