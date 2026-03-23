import { Link } from "react-router-dom";

function Header({ cartItemCount, onCartClick, searchTerm, onSearchChange }) {
  return (
    <div>
      <Link to="/">
        <h1>🛒 QuickCart</h1>
      </Link>

      <input
        type="text"
        placeholder="Search..."
        value={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
      />

      <button onClick={onCartClick}>
        Cart ({cartItemCount})
      </button>

      <div>
        <Link to="/">Home</Link>
        <Link to="/category/Electronics">Electronics</Link>
        <Link to="/category/Accessories">Accessories</Link>
        <Link to="/category/Home">Home</Link>
        <Link to="/category/Sports">Sports</Link>
        <Link to="/cart">Cart Page</Link>
      </div>
    </div>
  );
}

export default Header;
