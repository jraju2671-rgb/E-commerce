import React from 'react'
import { useEffect, useState } from 'react'
import Prodcat from '../../components/home/Prodcat'
import { db } from '../../firebase';
import { collection, getDocs } from 'firebase/firestore';

const Furniture = ({onAddToCart}) => {
  const [furniture, setFurniture] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const fetchFurniture = async () => {
      try {
        const colref = collection(db, 'furniture');
        const snapshot = await getDocs(colref);
        const furnitureData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setFurniture(furnitureData);
      } catch (error) {
        console.error("Error fetching furniture data: ", error);
      } finally {
        setLoading(false);
      }
    };

    fetchFurniture();
  }, []);
  return (
    <div>
      <Prodcat/>
      {loading ? (<p>Loading products...</p>) : 
        furniture.length > 0 ? (
          <div className='elecprods'>
          {furniture.map(item => (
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

export default Furniture