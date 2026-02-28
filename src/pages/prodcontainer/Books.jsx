import {React, useState, useEffect} from 'react'
import Prodcat from '../../components/home/Prodcat'
import { db } from '../../firebase';
import { collection, getDocs } from 'firebase/firestore';
import './prod.css'

const Books = ({onAddToCart}) => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const colref = collection(db, 'books');
        const snapshot = await getDocs(colref);
        const booksData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setBooks(booksData);
      } catch (error) {
        console.error("Error fetching books data: ", error);
      } finally {
        setLoading(false);
      }
    };

    fetchBooks();
  }, []);

  return (
    <div>
      <Prodcat/>
      {loading ? (<p>Loading products...</p>) : 
        books.length > 0 ? (
          <div className='elecprods'>
          {books.map(item => (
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

export default Books