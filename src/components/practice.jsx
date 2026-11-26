import React, { useState } from 'react';
const TextImage = '/test.png';

function MyFirstButton() {
  return (
    <button>First Button</button>
  );
}

const user = {
  name: 'Vijayta',
  lastName: 'Panchal',
  imageUrl: 'https://media.licdn.com/dms/image/v2/D5603AQFj6YFYdDHGcQ/profile-displayphoto-shrink_800_800/B56Z701T1nGUAg-/0/1782224077313?e=1796860800&v=beta&t=jBxJMb9IgQx0epMIgzmTDOKLv9mLPuUaPekL6e5WUXI',
  imageSize: 90,
};

function Authentication({ isAuthenticated }) {
  let authentication;

  if (isAuthenticated) {
    authentication = <h1>Welcome back {user.name}!</h1>;
  } else {
    authentication = <h1>Please sign up.</h1>;
  }

  return authentication;
}

const products = [
  { title: 'Shirt', id: 1, color: 'red', price: 100 ,imageUrl: TextImage},
  { title: 'Pant', id: 2, color: 'blue', price: 110 ,imageUrl: TextImage},
  { title: 'Shoes', id: 3, color: 'green', price: 120 ,imageUrl: TextImage},
  { title: 'Hat', id: 4, color: 'brown', price: 130 ,imageUrl: TextImage},
  { title: 'Gloves', id: 5, color: 'purple', price: 140 ,imageUrl: TextImage},
  { title: 'Scarf', id: 6, color: 'orange', price: 150 ,imageUrl: TextImage},
  { title: 'Socks', id: 7, color: 'pink', price: 160 ,imageUrl: TextImage},
  { title: 'Tie', id: 8, color: 'cyan', price: 170 ,imageUrl: TextImage},
];


//Cart Item add and remove

function CartItemAddRemove({ price, count, onCountChange }) {
  function AddItem() {
    onCountChange(count + 1);
  }

  function RemoveItem() {
    onCountChange(count - 1);
  }

  return (
    <>
      <div className="cart-item-add-remove">
        <button onClick={RemoveItem} disabled={count <= 0}>Remove Item</button>
        <span>Item Count: {count}</span>
        <button onClick={AddItem}>Add Item</button>
      </div>
      <div className="price-calculated">Price calculated: ${count * price}</div>
    </>
  );
}


function TotalCartItems({ count }) {
  return (
    <div className="total-cart-items">Total Cart Items: {count}</div>
  );
}

function TotalCartPrice({ price }) {
  return (
    <div className="total-cart-price">Total Cart Price: ${price}</div>
  );
}


const Practice = () => {
  const [authInput, setAuthInput] = useState('true');
  const isAuthenticated = authInput === 'true';
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [counts, setCounts] = useState({});
  const totalCount = products.reduce(
    (sum, product) => sum + (counts[product.id] || 0),
    0
  );

  function updateCount(productId, nextCount) {
    setCounts((current) => ({
      ...current,
      [productId]: nextCount,
    }));
  }
  const totalPrice = products.reduce(
    (sum, product) => sum + (product.price * (counts[product.id] || 0)),
    0
  );
  
    return (
        <div>
          <h1>Practice</h1>

          <div className="code-peactice-container">
            
            <div className="code-container">
  {` {function MyFirstButton() {
    return (
      <button>First Button</button>
      
      
      // we can call this function in the return statement as much time we want
      <MyFirstButton />
    );
  }}`}
           </div>

          <MyFirstButton />
        </div>   
          
        <div className="code-peactice-container">
          <div className="code-container">
{`{const user = {
  name: 'Vijayta',
  lastName: 'Panchal',
  imageUrl: 'https://media.licdn.com/dms/image/v2/D5603AQFj6YFYdDHGcQ/profile-displayphoto-shrink_800_800/B56Z701T1nGUAg-/0/1782224077313?e=1796860800&v=beta&t=jBxJMb9IgQx0epMIgzmTDOKLv9mLPuUaPekL6e5WUXI',
  imageSize: 90,
};`}
          </div>

          <h2>Profile of {user.name} {user.lastName}</h2>
          <img className="avatar"
            src={user.imageUrl}
            alt={'Photo of ' + user.name}
            width={user.imageSize}
            height={user.imageSize}
            style={{
              borderRadius: '50%',
            }}
          />
        </div>

        <div className="code-peactice-container">
          <div className="code-container">
            {`const [authInput, setAuthInput] = useState('true');
const isAuthenticated = authInput === 'true';

<input
  value={authInput}
  onChange={(event) => setAuthInput(event.target.value)}
/>

if (isAuthenticated) {
  authentication = <h1>Welcome back {user.name}!</h1>;
} else {
  authentication = <h1>Please sign up.</h1>;
}`}
          </div>

          <label>
            isAuthenticated{' '}
            <input
              value={authInput}
              onChange={(event) => setAuthInput(event.target.value)}
            />
            <br />
            <small><b>*Enter 'true' to sign in and 'false' to sign out/</b></small>
            
          </label>
          <Authentication isAuthenticated={isAuthenticated} />
        </div>

        <div className="code-peactice-container">
          <div className="code-container">
            {`const products = [
  { title: 'Shirt', id: 1, color: 'red', price: 100, imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRFKSFKD0WAF0YlXJFrogsHiAsqvrAzd9RUloFiqxwJig&s=10',
  { title: 'Pant', id: 2, color: 'blue', price: 110, imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRFKSFKD0WAF0YlXJFrogsHiAsqvrAzd9RUloFiqxwJig&s=10' },
  { title: 'Shoes', id: 3, color: 'green', price: 120, imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRFKSFKD0WAF0YlXJFrogsHiAsqvrAzd9RUloFiqxwJig&s=10' },
  { title: 'Hat', id: 4, color: 'brown', price: 130, imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRFKSFKD0WAF0YlXJFrogsHiAsqvrAzd9RUloFiqxwJig&s=10' },
  { title: 'Gloves', id: 5, color: 'purple', price: 140, imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRFKSFKD0WAF0YlXJFrogsHiAsqvrAzd9RUloFiqxwJig&s=10' },
  { title: 'Scarf', id: 6, color: 'orange', price: 150, imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRFKSFKD0WAF0YlXJFrogsHiAsqvrAzd9RUloFiqxwJig&s=10' },
  { title: 'Socks', id: 7, color: 'pink', price: 160, imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRFKSFKD0WAF0YlXJFrogsHiAsqvrAzd9RUloFiqxwJig&s=10' },
  { title: 'Tie', id: 8, color: 'gray', price: 170, imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRFKSFKD0WAF0YlXJFrogsHiAsqvrAzd9RUloFiqxwJig&s=10' },
];`}
          </div>

          <ul className="product-list">
            {products.map((product) => (
              <li key={product.id} style={{ backgroundColor: product.color }}>
                <p><strong>Product Name: </strong>{product.title}</p>
                <p><img src={product.imageUrl} alt={product.title} width={100} height={100} /></p>
                <p><strong>Product Price: </strong>${product.price}</p>
                <CartItemAddRemove
                  price={product.price}
                  count={counts[product.id] || 0}
                  onCountChange={(nextCount) => updateCount(product.id, nextCount)}
                />
              </li>
            ))}
          </ul>  

          <div className="total-cart-items">
            <TotalCartItems count={totalCount} />
            <TotalCartPrice price={totalPrice} />
          </div>  
        </div>

        <div className="code-peactice-container">
          <div className="code-container">
            {`const [isModalOpen, setIsModalOpen] = useState(false);

<button onClick={() => setIsModalOpen(true)}>Show Modal</button>

{isModalOpen && (
  <div className="modal-box">
    <h1>Alert Box</h1>
    <p>Button clicked</p>
    <button onClick={() => setIsModalOpen(false)}>Close</button>
  </div>
)}`}
          </div>
          <button type="button" onClick={() => setIsModalOpen(true)}>Show Modal</button>

          {isModalOpen && (
            <div className="modal-box">
              <div className="modal-box-content">
              <h1>Alert Box</h1>
                <p>Button clicked</p>
                <button type="button" onClick={() => setIsModalOpen(false)}>Close</button>
              </div>
            </div>
          )}

        </div>
      </div> 
    );
};
export default Practice;