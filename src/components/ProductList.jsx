import plants from "../data";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../features/cart/cartSlice";

function ProductList() {
  const dispatch = useDispatch();
  const cartItems = useSelector(state => state.cart.items);

  const isInCart = (id) => cartItems.some(item => item.id === id);

  const categories = [...new Set(plants.map(p => p.category))];

  return (
    <div className="products-container">
  {categories.map(category => (
    <div key={category} className="category">
      <h2>{category}</h2>
      <div className="product-grid">
        {plants
          .filter(p => p.category === category)
          .map(plant => (
            <div key={plant.id} className="card">
              <img src={plant.image} alt={plant.name} />
              <h3>{plant.name}</h3>
              <p>₹{plant.price}</p>
              <button
                className="btn"
                onClick={() => dispatch(addToCart(plant))}
                disabled={isInCart(plant.id)}
              >
                {isInCart(plant.id) ? "Added" : "Add to Cart"}
              </button>
            </div>
          ))}
      </div>
    </div>
  ))}
</div>
  );
}

export default ProductList;
