import React from 'react'
import './Header.css'
const Header = () => {
  const scrollToRestaurants = () => {
    const element = document.getElementById('shop-list');
    if (element) element.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="header">
        <div className="header-contents">
            <h2>Discover the Best Restaurants Near You</h2>
            <p>Order from a wide variety of restaurants offering your favorite cuisines. Browse, filter by rating or cuisine type, and find the perfect restaurant for your taste!</p>
            <button onClick={scrollToRestaurants}>Explore Restaurants</button>
        </div>
    </div>
  )
}

export default Header
