function CartPage({ cart, onUpdateQuantity, onRemoveItem }) {
  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div>
      <h1>Cart Page</h1>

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

export default CartPage;
