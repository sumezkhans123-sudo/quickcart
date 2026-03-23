function ProductCard({ product, onAddToCart }) {
  return (
    <div>
      <img src={product.image} width="120" />
      <h3>{product.name}</h3>
      <p>{product.description}</p>
      <p>${product.price}</p>

      <button onClick={() => onAddToCart(product)}>
        Add to Cart
      </button>
    </div>
  );
}

export default ProductCard;
