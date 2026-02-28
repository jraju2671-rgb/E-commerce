import React, { useEffect, useRef, useState } from 'react'
import Prodcat from '../../components/home/Prodcat'
import './Home.css'
import img1 from './images/banner1.jpg'
import img2 from './images/off.webp'
import img3 from './images/off_elec.webp'
import img4 from './images/off_cloth.jpg'
import img5 from './images/bed.webp'
import { db } from '../../firebase';
import { collection, getDocs } from 'firebase/firestore';
const Home = ({onAddToCart}) => {
  
  const scrollRef = useRef(null);
  const autoScrollRef = useRef(null);
  const [products,setProducts]= useState([]);
  const [sortOrder, setSortOrder] = useState('none');

const images = [
  img2,
  img3,
  img5,
  img4,
  img1,
];

useEffect(() => {
  const scroll = () =>{
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      if (scrollLeft + clientWidth >= scrollWidth -1) {
        scrollRef.current.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        scrollRef.current.scrollBy({ left: clientWidth, behavior: 'smooth' });
      }
  }
};
autoScrollRef.current = setInterval(scroll, 4000);
return () => { clearInterval(autoScrollRef.current); };
}, []);
const scrollLeft = () => {
  scrollRef.current.scrollBy({ left: -scrollRef.current.clientWidth, behavior: 'smooth' });
};
const scrollRight = () => {
  scrollRef.current.scrollBy({ left: scrollRef.current.clientWidth, behavior: 'smooth' });
};
// Api calling
useEffect(() => {
  const fetchProducts = async () => { 
    try{
        const querySnapshot = await getDocs(collection(db,"products"));
        const firestoreProducts = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data(), }));
        if (firestoreProducts.length > 0) {
          setProducts(firestoreProducts);
        }
      
}
        catch (error) {
          console.error("Error fetching products: ", error);
        }
     
    };
    fetchProducts();
}, []);

// Sort products by price
const sortProductsByPrice = () => {
  let newOrder = 'none';
  if (sortOrder === 'none') newOrder = 'asc';
  else if (sortOrder === 'asc') newOrder = 'desc';
  setSortOrder(newOrder);
};

const getSortedProducts = () => {
  if (sortOrder === 'none') return products;
  
  const sorted = [...products].sort((a, b) => {
    const priceA = parseFloat(String(a.price).replace(/,/g, '').replace(/₹/g, ''));
    const priceB = parseFloat(String(b.price).replace(/,/g, '').replace(/₹/g, ''));
    
    // Handle NaN cases
    if (isNaN(priceA) || isNaN(priceB)) return 0;
    
    return sortOrder === 'asc' ? priceA - priceB : priceB - priceA;
  });
  return sorted;
};

  return (
    <div>
      <Prodcat/>
      <div className="banner-wrapper">
         <button className="scroll-btn left" onClick={scrollLeft}>
          &#10094;
        </button>
        <div className="banner-container" ref={scrollRef}>
        {images.map((img, index) => (
          <div className="banner-item" key={index}>
            <img src={img} alt={`Banner ${index + 1}`} className="banner-img" />
          </div>
        ))}
        <button className="scroll-btn right" onClick={scrollRight}>
          &#10095;
        </button>
      </div>
      </div>
      {/* Api calling */}
      <div className="product-section">
        <div className="section-header">
          <h2 className='section-title'>Featured Products</h2>
          <button 
            className={`sort-btn ${sortOrder}`}
            onClick={sortProductsByPrice}
            title="Sort by Price"
          >
            {sortOrder === 'asc' && '↑ Price: Low to High'}
            {sortOrder === 'desc' && '↓ Price: High to Low'}
            {sortOrder === 'none' && '⇅ Sort by Price'}
          </button>
        </div>
        {Array.isArray(products) && products.length > 0 ? (
        <div className="product-grid">
            {getSortedProducts().map((product)=> (
              <div className="product-card" key={product.id}>
                <img src={product.image} alt={product.title} className='product-imag'/>
                <h3 className='product-title'>{product.title}</h3>
                <p className='product-price'>₹{product.price}</p>
                {/* <p className='product-rating'>Rating: {product.rating.rate}</p> */}
                <button onClick={() => onAddToCart(product)} className='add-to-cart-btn'>
                  Add to cart
                </button>
              </div>

            ))}
            </div>
          ):(
            <p>Loading Products ...</p>
          )}
          
        </div>
      </div>
    


  );
};

export default Home;