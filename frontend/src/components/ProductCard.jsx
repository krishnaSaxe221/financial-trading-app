export default function ProductCard({ product, onClick }) {
  return (
    <div className="product-card" onClick={() => onClick(product)}>
      <h3>{product.name}</h3>
      <p>{product.category} • ₹{product.pricePerUnit}</p>
      <p>{product.metric}</p>
    </div>
  );
}
