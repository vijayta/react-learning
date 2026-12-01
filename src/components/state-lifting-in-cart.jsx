import { useState } from "react";
import styles from './cart.module.css';

const products = [
  { id: 'furniture', name: 'Furniture', price: 100, maxQuantity: 4 },
  { id: 'electronics', name: 'Electronics', price: 110, maxQuantity: 10 },
];

export const ShoppingCart = () => {
  const [cartItems, setCartItems] = useState({
    furniture: 0,
    electronics: 0,
  });
  

  const handleAddToCart = (product, maxQuantity) => {
    if (cartItems[product] >= maxQuantity) return;
    setCartItems({
      ...cartItems,
      [product]: cartItems[product] + 1,
    });
  }

  const handleRemoveFromCart = (product) => {
    if (cartItems[product] <= 0) return;
    setCartItems({
      ...cartItems,
      [product]: cartItems[product] - 1,
    });
  }

  const clearCart = () => {
    setCartItems({
      furniture: 0,
      electronics: 0,
    });
  }

  return (
    <>
      <div className={styles.pageContainer}>
        <div className={styles.productContainer}>
          {products.map((product) => (
            <ProductCard
              key={product.id}
              name={product.name}
              price={product.price}
              quantity={cartItems[product.id]}
              maxQuantity={product.maxQuantity}
              onAddToCart={(maxQuantity) => handleAddToCart(product.id, maxQuantity)}
              onRemoveFromCart={() => handleRemoveFromCart(product.id)}
            />
          ))}
        </div>

        <CartSummary cartItems={cartItems} products={products} />
      </div>

      <button onClick={clearCart}>Clear Cart</button>
    </>
  )
}  

export const ProductCard = ({name, price, quantity, maxQuantity, onAddToCart, onRemoveFromCart}) => {
  const isMaxReached = quantity >= maxQuantity;

  return (
    <div className={styles.productCard}>
      <h1>category: {name}</h1>
      <p>Price: {price}</p>
      <div className={styles.quantityContainer}>
        <button onClick={onRemoveFromCart} disabled={quantity === 0} className={styles.quantityButton}>-</button>
        <span className={styles.quantity}>Quantity: {quantity}</span>
        <button onClick={() => onAddToCart(maxQuantity)} disabled={isMaxReached} className={styles.quantityButton}>+</button>   
      </div>
      {isMaxReached && <p>Maximum {maxQuantity} items allowed</p>}
    </div>
  );
}

export const CartSummary = ({cartItems, products}) => {
  let totalItems = 0;
  let totalPrice = 0;

  for (const product of products) {
    const quantity = cartItems[product.id];
    totalItems = totalItems + quantity;
    totalPrice = totalPrice + (product.price * quantity);
  }

  return (
    <div className={styles.CartSummary}>
      <h1 className={styles.CartSummaryTitle}>Cart Summary</h1>
      <p>Total Items: {totalItems}</p>
      <p>Total Price: ${totalPrice}</p>
    </div>
  );
}