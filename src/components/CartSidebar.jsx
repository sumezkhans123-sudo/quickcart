function CartSidebar({ isOpen, onClose, cart, onUpdateQuantity, onRemoveItem }) {
  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div style={{
      position: "fixed",
      right: isOpen ? 0 : "-300px",
      top: 0,
      width: "300px",
      height: "100%",
      background: "white",
      borderLeft: "1px solid #ccc",
      padding: "10px",
      transition: "0.3s"
    }}>
      <h2>Cart</h2>
      <button onClick={onClose}>Close</button>

      {cart.length === 0 ? (
        <p>Cart is empty</p>
      ) : (
        cart.map(item => (
          <div key={item.id}>
            <p>{item.name}</p>
            <p>${item.price}</p>

            <button onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}>-</button>
            {item.quantity}
            <button onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}>+</button>

            <button onClick={() => onRemoveItem(item.id)}>Remove</button>
          </div>
        ))
      )}

      <h3>Total: ${total.toFixed(2)}</h3>
    </div>
  );
}

export default CartSidebar;
