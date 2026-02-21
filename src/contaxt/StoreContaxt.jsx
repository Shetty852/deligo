import { useEffect, useState } from "react";
import PropTypes from 'prop-types';
import { shop_list } from "../assets/assets";
import { StoreContext } from "./StoreContext";

const StoreCOntextProvider=({children})=>{

    const [filteredShops, setFilteredShops] = useState(shop_list);
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedCuisine, setSelectedCuisine] = useState("All");
    const [selectedRating, setSelectedRating] = useState("All");

    // Filter restaurants based on search and filters
    useEffect(() => {
        let filtered = shop_list;

        // Search filter - search by name or cuisine
        if (searchQuery.trim()) {
            filtered = filtered.filter(shop =>
                shop.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                shop.cuisine.toLowerCase().includes(searchQuery.toLowerCase()) ||
                shop.description.toLowerCase().includes(searchQuery.toLowerCase())
            );
        }

        // Cuisine filter
        if (selectedCuisine !== "All") {
            filtered = filtered.filter(shop =>
                shop.cuisine === selectedCuisine
            );
        }

        // Rating filter
        if (selectedRating !== "All") {
            const ratingValue = parseFloat(selectedRating);
            filtered = filtered.filter(shop =>
                shop.rating >= ratingValue
            );
        }

        setFilteredShops(filtered);
    }, [searchQuery, selectedCuisine, selectedRating]);

    const contextValue={
        shops: shop_list,
        filteredShops,
        searchQuery,
        setSearchQuery,
        selectedCuisine,
        setSelectedCuisine,
        selectedRating,
        setSelectedRating,
        clearAllFilters: () => {
            setSearchQuery("");
            setSelectedCuisine("All");
            setSelectedRating("All");
        }
    }
    
    return(
        <StoreContext.Provider value={contextValue}>
            {children}
        </StoreContext.Provider>
    )


}

StoreCOntextProvider.propTypes = {
    children: PropTypes.node.isRequired
};

export { StoreContext };
export default StoreCOntextProvider