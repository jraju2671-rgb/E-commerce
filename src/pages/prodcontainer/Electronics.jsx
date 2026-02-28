import {React, useState, useEffect} from 'react'
import Prodcat from '../../components/home/Prodcat'
import { db } from '../../firebase';
import { collection, getDocs } from 'firebase/firestore';
import './prod.css'

const Electronics = ({onAddToCart}) => {
  const [electronics, setElectronics] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchElectronics = async () => {
      try {
        const colref = collection(db, 'electronics');
        const snapshot = await getDocs(colref);
        const electronicsData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setElectronics(electronicsData);
      } catch (error) {
        console.error("Error fetching electronics data: ", error);
      } finally {
        setLoading(false);
      }
    };

    fetchElectronics();
  }, []);

  return (
    <div>
      <Prodcat/>
      {loading ? (<p>Loading products...</p>) : 
        electronics.length > 0 ? (
          <div className='elecprods'>
          {electronics.map(item => (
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

export default Electronics