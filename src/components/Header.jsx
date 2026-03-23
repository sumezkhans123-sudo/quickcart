function Header({ cartItemCount, onCartClick }) {
  return (
    <div>
      <h1>🛒 QuickCart</h1>

      <button onClick={onCartClick}>
        Cart ({cartItemCount})
      </button>
    </div>
  );
}

export default Header;
