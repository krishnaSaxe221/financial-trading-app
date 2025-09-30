import { useEffect, useState } from "react";
import API from "../../api/axios";
import ProductCard from "../../components/ProductCard";
import { useNavigate } from "react-router-dom";

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    API.get("/products").then((res) => setProducts(res.data));
  }, []);

  return (
    <div>
      <h2>Products</h2>
      {products.map((p) => (
        <ProductCard key={p._id} product={p} onClick={() => navigate(`/products/${p._id}`)} />
      ))}
    </div>
  );
}
