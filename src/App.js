import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { supabase } from './data/supabaseClient';
import Navbar from './components/home/Navbar';
// import Prodcat from './components/home/Prodcat';
import Home from './pages/topcontainer/Home';
import About from './pages/topcontainer/About';
import Contact from './pages/topcontainer/Contact';
import Cart from './pages/topcontainer/Cart';
import Login from './pages/topcontainer/Login';
import Electronics from './pages/prodcontainer/Electronics';
import Books from './pages/prodcontainer/Books';
import Clothing from './pages/prodcontainer/Clothing';
import Furniture from './pages/prodcontainer/Furniture';
import Sports from './pages/prodcontainer/Sports';
import SearchResults from './pages/topcontainer/SearchResults'; 
import Signup from './pages/topcontainer/Signup';
import Jewelleries from './pages/prodcontainer/Jewelleries';
import Homeappliances from './pages/prodcontainer/Homeappliances';

const App = () => {
  const [cartItems, setCartItems] = useState([]);

  // helper to reload cart from supabase
  const refreshCart = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;
    const { data, error } = await supabase
      .from('cart_items')
      .select('*')
      .eq('user_id', user.id);
    if (!error && data) {
      setCartItems(data);
    }
  };

  // initial load
  useEffect(() => {
    refreshCart();
  }, []);

  const handleAddToCart = async (product) => {
    // always add to local state so navbar count updates immediately
    setCartItems(prev => [...prev, product]);

    // if there's a logged‑in user, also insert into supabase
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      return; // local-only cart for anonymous users
    }
    const { error } = await supabase.from('cart_items').insert([{
      user_id: user.id,
      product_id: product.id,
      title: product.title,
      price: product.price,
      image: product.image,
      description: product.description?.slice(0, 200) // optional
    }]);
    if (error) {
      console.error('Error adding to cart:', error);
    } else {
      // reload from database to keep local state consistent
      refreshCart();
    }
  };

  const handleRemoveFromCart = async (rowId) => {
    // remove locally first, using id match or index fallback
    setCartItems(prev => prev.filter(item => item.id !== rowId));

    // if a user is logged in also delete from supabase
    const { data: { user } } = await supabase.auth.getUser();
    if (user) {
      const { error } = await supabase
        .from('cart_items')
        .delete()
        .eq('id', rowId);
      if (error) {
        console.error('Error removing from cart:', error);
      } else {
        refreshCart();
      }
    }
  };
  return (
    <div>
    <BrowserRouter>
    <Navbar cartCount={cartItems.length}/>
    {/* <Prodcat/> */}
    <Routes>
      <Route path="/" element={<Home onAddToCart={handleAddToCart}/>}/>
      <Route path="/about" element={<About/>}/>
      <Route path="/contact" element={<Contact/>}/>
      <Route path="/cart" element={<Cart cartItems={cartItems} removeFromCart={handleRemoveFromCart}/>}/>
      <Route path="/login" element={<Login/>}/> 
    </Routes>
    <Routes>
    <Route path='/electronics' element={<Electronics  onAddToCart={handleAddToCart}/>}/>
    <Route path='/books' element={<Books  onAddToCart={handleAddToCart}/>}/>
    <Route path='/clothing' element={<Clothing onAddToCart={handleAddToCart}/>}/>
    <Route path='/furniture' element={<Furniture onAddToCart={handleAddToCart}/>}/>
    <Route path='/sports' element={<Sports onAddToCart={handleAddToCart}/>}/>
    <Route path="/search" element={<SearchResults onAddToCart={handleAddToCart} />} />
    <Route path="/signup" element={<Signup />} />
    <Route path="/jewelleries" element={<Jewelleries onAddToCart={handleAddToCart}/>}/>
    <Route path="/homeappliances" element={<Homeappliances onAddToCart={handleAddToCart}/>}/>






    </Routes> 
    </BrowserRouter>
    
    </div>
  );
}

export default App;
