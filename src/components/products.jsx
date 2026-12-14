import React, { useState } from 'react';

const SilverImage = '/iphone-silver.jpeg';
const GreyImage = '/iphone-grey.jpeg';
const GoldImage = '/iphone-gold.jpeg';
const GreenImage = '/iphone-green.jpeg';

const products = [
  { title: 'Iphone 11 Pro (Silver)', id: 1, color: 'silver', price: '999', storage: '64gb', imageUrl: SilverImage },
  { title: 'Iphone 11 Pro (Grey)', id: 2, color: 'grey', price: '1199', storage: '128gb', imageUrl: GreyImage },
  { title: 'Iphone 11 Pro (Gold)', id: 3, color: 'gold', price: '1399', storage: '256gb', imageUrl: GoldImage },
  { title: 'Iphone 11 Pro (Midnight Green)', id: 4, color: 'green', price: '1599', storage: '512gb', imageUrl: GreenImage },
];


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


const Products = () => {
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
      <h1>Products</h1>
      <div className="product-list-container">
        <ul className="product-list">
          {products.map((product) => (
            <li key={product.id} style={{ backgroundColor: product.color }}>
              <p><strong>Product Name: </strong>{product.title}</p>
              <p><img src={product.imageUrl} alt={product.title} width={100} height={100} /></p>
              <p><strong>Product Price: </strong>${product.price}</p>
              <p><strong>Product Storage: </strong>{product.storage}</p>
              <CartItemAddRemove
                price={product.price}
                count={counts[product.id] || 0}
                onCountChange={(nextCount) => updateCount(product.id, nextCount)}
              />
            </li>
          ))}
        </ul>  

        <div className="cart-summary">
          <div>
            <TotalCartItems count={totalCount} />
            <TotalCartPrice price={totalPrice} />
          </div>

          <div className="added-items">
            <h3>Added Items</h3>
            <ul>
              {products
                .filter((product) => (counts[product.id] || 0) > 0)
                .map((product) => (
                  <li key={product.id} className="added-item-block">
                    <div className="added-item-block-content">
                      <div className="added-item-image">
                        <img src={product.imageUrl} alt={product.title} width={100} height={100} />
                      </div>
                      <div className="added-item-block-content-details">
                        <div className="added-item-title">
                          {product.title}
                        </div>
                        <div className="added-item-quantity">
                          Qty: {counts[product.id]}
                        </div>
                        <div className="added-item-price">
                          ${product.price * counts[product.id]}
                        </div>
                        <div className="added-item-block-content-buttons">
                          <button onClick={() => updateCount(product.id, counts[product.id] - 1)}>Remove Item</button>
                        </div>
                      </div>
                    </div>
                  </li>
                ))}
            </ul>  
          </div>
        </div>
      </div></div>
  );
}  

export default Products;