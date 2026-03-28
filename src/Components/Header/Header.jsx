import React from 'react';
import { Link, NavLink } from 'react-router';

const Header = () => {
    const getActiveClass = ({isActive}) => isActive ? "text-color" : "";
    
    return (
        <div className='header-footer'>
            <NavLink to='/' className={({ isActive }) =>
            isActive ? "text-color" : ""}>Home</NavLink>
            <NavLink to='/mobiles' className={getActiveClass}>Mobiles</NavLink>
            <NavLink to='/laptops' className={getActiveClass}>laptops</NavLink>
            <NavLink to='/users' className={getActiveClass}>Users</NavLink>
            <NavLink to='/vipUsers' className={getActiveClass}>VIP Users</NavLink>
        </div>
    );
};

export default Header;