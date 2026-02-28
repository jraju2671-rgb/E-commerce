import React from 'react'
import './Navbar.css' 
// import Home from '../../pages/topcontainer/Home'
import shoppingcart from '../Assets/shopping-cart.png'
import searchicon from '../Assets/search-interface-symbol.png' 
import { Link } from 'react-router-dom'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../data/AuthProvider'
import { supabase } from '../../data/supabaseClient'
import img from './Gemini_Generated_Image_9plau49plau49pla.png'

const Navbar = ({cartCount}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();
  const { user } = useAuth();

  const handleSearch = (e) => {
    if (e.key === 'Enter') {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
      setSearchQuery('');
    }
  };
  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate('/');
  };
  
  return (
    
      <div className="head_container">
        <img src={img} alt="logo.png" className='logo' />
       <h1 className="title">VoltCart</h1>
       <div className="btn"> 
        <Link className="link_btn"to="/"> 
         <button className="buttons">Home</button>
         </Link>
        <input className="search" type="text" placeholder="Search for products " value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} onKeyDown={handleSearch}/>
         <img className="searchicon" src={searchicon} alt='search' onClick={() => navigate(`/search?q=${encodeURIComponent(searchQuery)}`)} style={{cursor: 'pointer'}}/>
         <Link className="link_btn" to="/about">
       <button className="buttons">About</button>
       </Link>
       <Link className="link_btn" to="/contact">
       <button className="buttons">Contact</button> 
       </Link>
       <Link className="link_btn" to="/cart">
        <img className="cart" src={shoppingcart} alt='cart'/>
        </Link>
       <div className="cart_counter">{cartCount}</div>
       
        </div>
        <div className='user-section'>
          {user ? (
            <div className='user-info'>
               <img
              src={`https://ui-avatars.com/api/?name=${user.email}&background=random`}
              alt="Profile"
              className="user-avatar"
            />
              <span className='user-name'>{user.user_metadata?.full_name || 'User'}</span>
              <button className='logout_btn' onClick={handleLogout}>Logout</button>
            </div>
          ) : (
          <Link className="link_btn" to="/login">
            <button className='login_btn'>Login</button>
            </Link> 
        
          )}
            </div>
        
         </div>
       
       
    
  );
};

export default Navbar