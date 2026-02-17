import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

function Header() {
  const items = useSelector(state => state.cart.items);
  const totalItems = items.reduce((total, item) => total + item.quantity, 0);

  return (
    <nav style={{ display: "flex", justifyContent: "space-between", padding: "10px" }}>
      <Link to="/">Home</Link>
      <Link to="/products">Products</Link>
      <Link to="/cart">🛒 {totalItems}</Link>
    </nav>
  );
}

export default Header;
