import React from 'react'
import './Cart.css'

const Cart = ({ cartItems, removeFromCart }) => {
  // calculate total from passed items
  const total = cartItems.reduce(
    (sum, item) => sum + Number(String(item.price).replace(/,/g, '')),
    0
  )

  return (
    <div className="cart-container">
      <h2 className='yourcart'>Your Cart <hr /></h2>

      {cartItems.length === 0 ? (
        <p>No items in cart.</p>
      ) : (
        <>
          <ul className="cart-list">
            {cartItems.map((product) => (
              <li key={product.id}>
                <img src={product.image} alt={product.title} width={50} />
                <span>{product.title}</span> :
                <span className='cart_price' style={{ fontWeight: 600 }}>
                  ₹{product.price}
                </span>
                <button
                  onClick={() => removeFromCart(product.id)}
                  className='remove-btn'
                >
                  -
                </button>
              </li>
            ))}
          </ul>

          <div
            className="cart-total"
            style={{
              textAlign: 'right',
              marginTop: '20px',
              fontWeight: 'bold'
            }}
          >
            Total: ₹{total}
            <br />
            <button className='checkout-btn'>
              Proceed to Checkout
            </button>
          </div>
        </>
      )}
    </div>
  )
}

export default Cart