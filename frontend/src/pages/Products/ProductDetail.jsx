import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../../api/axios";
import { useAuth } from "../../context/AuthContext";

export default function ProductDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const [product, setProduct] = useState(null);
  const [units, setUnits] = useState(1);

  useEffect(() => {
    API.get(`/products/${id}`).then((res) => setProduct(res.data));
  }, [id]);

  const handleBuy = async () => {
    try {
      await API.post("/transactions/buy", { productId: id, units });
      alert("Purchase successful");
    } catch (err) {
      alert(err.response?.data?.message || "Purchase failed");
    }
  };

  if (!product) return <p>Loading...</p>;

  return (
    <div>
      <h2>{product.name}</h2>
      <p>{product.description}</p>
      <p>Price: ₹{product.pricePerUnit}</p>
      <input type="number" value={units} onChange={(e) => setUnits(Number(e.target.value))} />
      {user && <button onClick={handleBuy}>Buy</button>}
    </div>
  );
}
