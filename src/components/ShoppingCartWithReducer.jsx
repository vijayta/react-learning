import React, { useReducer } from 'react';
import styles from './cart.module.css';

const initialState = {
  items: [],
  totalAmount: 0,
  totalItems: 0,
};

const ADD_ITEM = 'ADD_ITEM';
const REMOVE_ITEM = 'REMOVE_ITEM';
const UPDATE_QUANTITY = 'UPDATE_QUANTITY';
const CLEAR_CART = 'CLEAR_CART';

const cartReducer = (state, action) => {
  console.log("action taken: ", action);
  console.log("state test: ", state);
  switch (action.type) {
    case ADD_ITEM: {
      const existingItem = state.items.findIndex(
        item => item.id === action.payload.id
      )
      let updatedItems;
      if (existingItem >= 0) {
        updatedItems = [...state.items];
        updatedItems[existingItem] = {
          ...updatedItems[existingItem],
          quantity: updatedItems[existingItem].quantity + 1,
        }
      } else {
        updatedItems = [
          ...state.items, 
         {
          ...action.payload,
          quantity: 1,
         },
        ]  
      }
      return {
        ...state,
        items: updatedItems,
        totalAmount: updatedItems.reduce(
          (total, item) => total + item.price * item.quantity,
          0
        ),
        totalItems: updatedItems.reduce(
          (total, item) => total + item.quantity,
          0
        ),
      }
    };
    case REMOVE_ITEM: {
      const filteredItems = state.items.filter(
        item => item.id !== action.payload.id
      );
      return {
        ...state,
        items: filteredItems,
        totalAmount: filteredItems.reduce(
          (total, item) => total + item.price * item.quantity,
          0
        ),
        totalItems: filteredItems.reduce(
          (total, item) => total + item.quantity,
          0
        ),
      }
    }
    case UPDATE_QUANTITY: {
      if (action.payload.quantity === 0) {
        return cartReducer(state, {
          type: 'REMOVE_ITEM', 
          payload: {id: action.payload.id},
        });
      }
      const updatedQuantityItems = state.items.map(
        item => item.id === action.payload.id ? {
          ...item,
          quantity: action.payload.quantity,
        } : item
      );
      return {
        ...state,
        items: updatedQuantityItems,
        totalAmount: updatedQuantityItems.reduce(
          (total, item) => total + item.price * item.quantity,
          0
        ),
        totalItems: updatedQuantityItems.reduce(
          (total, item) => total + item.quantity,
          0
        ),
      }
    }

    case CLEAR_CART:
      return initialState;

    default:
      return state;
    }
}


export const ShoppingCartWithReducer = () => {

  const [state, dispatch] = useReducer(cartReducer, initialState);

  const products = [
    { id: 1, name: 'Product 1', price: 100 },
    { id: 2, name: 'Product 2', price: 200 },
    { id: 3, name: 'Product 3', price: 300 },
  ];

  
  return (
    <div>
      <h1>Shopping Cart With Reducer</h1>
      <div className={styles.pageContainer}>
        <div className={styles.productContainer}>
          {products.map((product) => (
            <div key={product.id}>
              <h2>{product.name}</h2>
              <p>${product.price}</p>
              <button onClick= {() => dispatch({type: ADD_ITEM, payload: product})}>Add to Cart</button>
            </div>
          ))}
        </div>
        <div className={styles.CartSummary}>
          <h2>Cart Summary</h2>
          {state.items.length === 0 ? (
            <p>No items in cart</p>
          ) : (
            <div>
              {
                state.items.map((item) => (
                  <div key={item.id}>
                    <p>{item.name} - {item.price} x {item.quantity} </p>
                    <br />
                    <button onClick= {() => 
                      dispatch({
                        type: UPDATE_QUANTITY, 
                        payload: {id: item.id, quantity: item.quantity - 1},
                        })
                      }
                    >-</button>
                    
                    <button onClick= {() => 
                      dispatch({
                        type: UPDATE_QUANTITY, 
                        payload: {id: item.id, quantity: item.quantity + 1},
                      })
                    }
                    >+</button>
                    
                    <button onClick= {() => 
                      dispatch({
                        type: REMOVE_ITEM, 
                        payload: {id: item.id },
                        })
                      }>Remove</button>
                  </div>
                ))
              }
            </div>
          )}
          <h3>Total Items: {state.totalItems}</h3>
          <h3>Total Amount: ${state.totalAmount.toFixed(2)}</h3>
          <button onClick= {() => dispatch({type: CLEAR_CART})}>Clear Cart</button>
        </div>  
      </div>  
    </div>
  )
}