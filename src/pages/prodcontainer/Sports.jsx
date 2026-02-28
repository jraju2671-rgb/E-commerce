import React from 'react'
import { useEffect, useState } from 'react'
import Prodcat from '../../components/home/Prodcat'
import { db } from '../../firebase';
import { collection, getDocs } from 'firebase/firestore';

const Sports = ({onAddToCart}) => {
  const [sports, setSports] = useState([]);
  const [loading, setLoading] = useState(true); 
  useEffect(() => {
    const fetchSports = async () => {
      try { 
        const colref = collection(db, 'sports');
        const snapshot = await getDocs(colref);
        const sportsData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setSports(sportsData);
      } catch (error) {
        console.error("Error fetching sports data: ", error);
      } finally {
        setLoading(false);
      }
    };

    fetchSports();
  }, []);
  return (
    <div>
      <Prodcat/>
      {loading ? (<p>Loading products...</p>) : 
        sports.length > 0 ? (
          <div className='elecprods'>
          {sports.map(item => (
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

export default Sports