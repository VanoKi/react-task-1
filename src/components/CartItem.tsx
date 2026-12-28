import { useDispatch } from 'react-redux';
import { addProduct, decreaseQuantity, removeProduct } from '../store/cartSlice';
import type { AppDispatch } from '../store/store';
import type { CartItem } from '../types/types';

type CartItemProps = {
  item: CartItem;
};

export const CartItemCard = ({ item }: CartItemProps) => {
  const dispatch = useDispatch<AppDispatch>();
  const totalPriceOfTheItem = item.price * item.quantity;

  return (
    <>
      <div className="cart-item-info">
        <p>{item.title}</p>
        <p>quantity: {item.quantity}</p>
        <p>price: {totalPriceOfTheItem}</p>
      </div>
      <div className="cart-controls">
        <button
          type="button"
          onClick={() => dispatch(addProduct(item))}
          className="cart-quantity-button"
        >
          +
        </button>
        <button
          type="button"
          onClick={() => dispatch(decreaseQuantity(item.id))}
          className="cart-quantity-button"
        >
          -
        </button>
        <button
          type="button"
          onClick={() => dispatch(removeProduct(item.id))}
          className="cart-remove-button"
        >
          remove
        </button>
      </div>
    </>
  );
};
