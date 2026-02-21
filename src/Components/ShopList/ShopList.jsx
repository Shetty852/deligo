import React, { useContext } from 'react'
import './ShopList.css'
import { StoreContext } from '../../contaxt/StoreContaxt'

const ShopList = () => {
    const { filteredShops } = useContext(StoreContext);

    // Empty state when no restaurants match the filters
    if (filteredShops.length === 0) {
        return (
            <div className='shop-list' id='shop-list'>
                <div className="empty-state">
                    <i className="fas fa-search empty-icon"></i>
                    <h2>No Restaurants Found</h2>
                    <p>Sorry, we couldn't find any restaurants matching your search or filters.</p>
                    <p className="empty-suggestion">Try adjusting your search criteria or filters.</p>
                </div>
            </div>
        );
    }

    return (
        <div className='shop-list' id='shop-list'>
            <h2>All Restaurants</h2>
            <p className="results-count">Showing {filteredShops.length} restaurant{filteredShops.length !== 1 ? 's' : ''}</p>
            <div className="shop-list-grid">
                {filteredShops.map((shop) => (
                    <div 
                        key={shop.id} 
                        className="shop-card"
                    >
                        <img 
                            src={shop.image} 
                            alt={shop.name} 
                            className="shop-card-image"
                            onError={(e) => {
                                e.target.src = 'https://via.placeholder.com/400x200?text=Restaurant';
                            }}
                        />
                        <div className="shop-card-info">
                            <div className="shop-card-header">
                                <h3>{shop.name}</h3>
                                <div className="shop-rating">
                                    <i className="fas fa-star"></i> {shop.rating}
                                </div>
                            </div>
                            <p className="shop-card-description">{shop.description}</p>
                            <div className="shop-card-meta">
                                <span className="shop-cuisine">
                                    <i className="fas fa-utensils"></i> {shop.cuisine}
                                </span>
                                <span className="shop-price-range">
                                    <i className="fas fa-rupee-sign"></i> {shop.priceRange}
                                </span>
                            </div>
                            <div className="shop-card-details">
                                <span className="shop-delivery-time">
                                    <i className="far fa-clock"></i> {shop.deliveryTime}
                                </span>
                                <span className="shop-distance">
                                    <i className="fas fa-map-marker-alt"></i> {shop.distance}
                                </span>
                            </div>
                            <p className="shop-address">
                                <i className="fas fa-location-dot"></i> {shop.address}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default ShopList
