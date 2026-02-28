import React, { useState, useEffect } from 'react'
import { useLocation } from 'react-router-dom';
import { db } from '../../firebase';
import { collection, getDocs } from 'firebase/firestore';
import './SearchResults.css' 


const SearchResults = ({onAddToCart}) => {
    const [products,setProducts]= useState([]);
    const [loading, setLoading] = useState(true);
    const [sortOrder, setSortOrder] = useState('none');

    const location = useLocation();
    const searchParams= new URLSearchParams(location.search);
    const query = searchParams.get('q')?.toLowerCase() ||'';
    useEffect(() => {
      const fetchProducts = async () => { 
        try{
          // fetch products from every category collection we maintain
          const collections = [
            "products",
            "electronics",
            "books",
            "furniture",
            "clothing",
            "homeappliances",
            "jewelleries",
            "sports"
            // add any other category names you created in Firestore
          ];

          const promises = collections.map(async (colName) => {
            const colRef = collection(db, colName);
            const snap = await getDocs(colRef);
            return snap.docs.map(d => ({ id: d.id, category: colName, ...d.data() }));
          });

          const results = await Promise.all(promises);
          // flatten the arrays returned by each collection
          const combined = results.flat();
          setProducts(combined);
        } catch (error) {
          console.error("Error fetching products: ", error);
        } finally {
          setLoading(false);
        }
      };
      fetchProducts();
    }, []);

    // Recompute filteredProducts whenever products or query changes
    const filteredProducts = products.filter(product => {
      const name = product.title?.toLowerCase() || '';
      const description = product.description?.toLowerCase() || '';
      return query === '' || name.includes(query) || description.includes(query);
    });

    // Sort products by price
    const sortProductsByPrice = () => {
      let newOrder = 'none';
      if (sortOrder === 'none') newOrder = 'asc';
      else if (sortOrder === 'asc') newOrder = 'desc';
      setSortOrder(newOrder);
    };

    const getSortedProducts = () => {
      if (sortOrder === 'none') return filteredProducts;
      
      const sorted = [...filteredProducts].sort((a, b) => {
        const priceA = parseFloat(String(a.price).replace(/,/g, '').replace(/₹/g, ''));
        const priceB = parseFloat(String(b.price).replace(/,/g, '').replace(/₹/g, ''));
        
        // Handle NaN cases
        if (isNaN(priceA) || isNaN(priceB)) return 0;
        
        return sortOrder === 'asc' ? priceA - priceB : priceB - priceA;
      });
      return sorted;
    };
    if (loading) {
      return <div>Loading...</div>;
    }

  return (
    <div style={{ padding: '20px'}}>
      <div className="search-header">
        <h2>Search Results for:"{query}"</h2>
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
      {filteredProducts.length > 0 ? (
     <div className="grid">
       {getSortedProducts().map((product)=> (
              <div className="product-contain" key={product.id}>
                <img src={product.image} alt={product.title} className='product-img'/>
                <div className="prodcon">
                <div className="prod_details">
                <h3 className='product_title'>{product.title}</h3>
                <p className='product_description'>{product.description}</p>
                <p className='product_price'>₹{product.price}</p>
                </div>
                <button onClick={() => onAddToCart(product)} className='add-to-cartbtn'>Add to Cart</button>
                </div>
     </div>
       ))}
       </div>
      ) : (
        <p>No products found matching your search.</p>
      )}
    </div>
  )
};

export default SearchResults;