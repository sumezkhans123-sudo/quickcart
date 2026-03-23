import ProductList from "./ProductList";

function HomePage({ products, onAddToCart, searchTerm }) {
  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      {searchTerm && <p>Found {filtered.length} products</p>}

      <ProductList 
        products={filtered} 
        onAddToCart={onAddToCart} 
      />

      {filtered.length === 0 && <p>No products found</p>}
    </div>
  );
}

export default HomePage;
