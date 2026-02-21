import React, { useState } from 'react'
import './NavBar.css'
import { assets } from '../../assets/assets'
import { Link, useLocation, useNavigate } from 'react-router-dom';

const NavBar = () => {

    const [menu,setMenu]=useState("home");
    const location = useLocation();
    const navigate = useNavigate();

    const handleScrollToSection = (sectionId, menuName) => {
        setMenu(menuName);
        if (location.pathname !== '/') {
            navigate('/');
            setTimeout(() => {
                const element = document.getElementById(sectionId);
                if (element) element.scrollIntoView({ behavior: 'smooth' });
            }, 100);
        } else {
            const element = document.getElementById(sectionId);
            if (element) element.scrollIntoView({ behavior: 'smooth' });
        }
    };

  return (
    <div className='NavBar'>
        <Link to='./'><img src={assets.logo} alt="" className="logo" /></Link>
        
        <ul className="navbar-menu">
            <Link to='/' className={menu=="home"?"active":""} onClick={()=>setMenu("home")} >Home</Link>
            <a onClick={()=>handleScrollToSection('shop-list', 'restaurants')} className={menu=="restaurants"?"active":""} style={{cursor: 'pointer'}}>Restaurants</a>
            <a onClick={()=>handleScrollToSection('footer', 'contact-us')} className={menu=="contact-us"?"active":""} style={{cursor: 'pointer'}}>Contact Us</a>
        </ul>

        <div className="navbar-right">
            <div className="navbar-info">
                <i className="fas fa-phone-alt"></i>
                <span>Help</span>
            </div>
        </div>
        
    </div>
  )
}

export default NavBar
