import React from 'react'
import { useEffect, useState } from 'react'
import Prodcat from '../../components/home/Prodcat'
import { db } from '../../firebase';
import { collection, getDocs } from 'firebase/firestore';

const Clothing = ({onAddToCart}) => {
  const [clothing, setClothing] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const fetchClothing = async () => {
      try {
        const colref = collection(db, 'clothing');
        const snapshot = await getDocs(colref);
        const clothingData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setClothing(clothingData);
      } catch (error) {
        console.error("Error fetching clothing data: ", error);
      } finally {
        setLoading(false);
      }
    };

    fetchClothing();
  }, []);
  return (
    <div>
      <Prodcat/>
      {loading ? (<p>Loading products...</p>) : 
        clothing.length > 0 ? (
          <div className='elecprods'>
          {clothing.map(item => (
            <div className='elecprod' key={item.id}>
              <img className='elec_img' src={item.image} alt={item.title} />  
              <h2 className='electitle'>{item.title}</h2>
              <p className='elecdesc'>{item.description}</p>
              <p className='elecprice'>Price: ₹{item.price}</p>
              <button onClick={() => onAddToCart(item)} className='add-to-cart-btn'>Add to Cart</button>
            </div>
          ))} 
          </div>
        ) : (
          <p>No products found.</p>
        )}
      </div>
  );
};

export default Clothing