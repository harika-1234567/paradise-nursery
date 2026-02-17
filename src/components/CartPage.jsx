import { useSelector, useDispatch } from "react-redux";
import {
  increaseQuantity,
  decreaseQuantity,
  deleteItem
} from "../features/cart/cartSlice";
import { Link } from "react-router-dom";

function CartPage() {
  const dispatch = useDispatch();
  const items = useSelector(state => state.cart.items);

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalCost = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="cart-container">
  <div className="total-box">
    Total Items: {totalItems} <br />
    Total Cost: ₹{totalCost}
  </div>

  {items.map(item => (
    <div key={item.id} className="cart-item">
      <img src={item.image} alt={item.name} />
      <div className="cart-details">
        <h3>{item.name}</h3>
        <p>₹{item.price}</p>
      </div>

      <div className="cart-buttons">
        <button className="btn" onClick={() => dispatch(increaseQuantity(item.id))}>+</button>
        {item.quantity}
        <button className="btn" onClick={() => dispatch(decreaseQuantity(item.id))}>-</button>
        <button className="btn" onClick={() => dispatch(deleteItem(item.id))}>
          Delete
        </button>
      </div>
    </div>
  ))}

  <button className="btn" onClick={() => alert("Coming Soon")}>
    Checkout
  </button>

  <br /><br />

  <Link to="/products">
    <button className="btn">Continue Shopping</button>
  </Link>
</div>

  );
}

export default CartPage;
