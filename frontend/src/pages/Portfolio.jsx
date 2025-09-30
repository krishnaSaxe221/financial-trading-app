import { useEffect, useState } from "react";
import API from "../api/axios";

export default function Portfolio() {
  const [data, setData] = useState(null);

  useEffect(() => {
    API.get("/portfolio")
      .then((res) => setData(res.data))
      .catch((err) => console.error("Error fetching portfolio:", err));
  }, []);

  if (!data) return <p>Loading portfolio...</p>;

  return (
    <div className="container">
      <h2>Portfolio</h2>
      <p><strong>Wallet:</strong> ₹{data.walletBalance}</p>
      <p><strong>Total Invested:</strong> ₹{data.totalInvested}</p>
      <p><strong>Current Value:</strong> ₹{data.totalCurrentValue}</p>
      <p><strong>Returns:</strong> ₹{data.totalReturns}</p>

      <h3>Holdings</h3>
      {data.items.length === 0 ? (
        <p>No holdings yet. Buy some products!</p>
      ) : (
        data.items.map((i) => (
          <div key={i.product._id} className="portfolio-item">
            <strong>{i.product.name}</strong> – {i.units} units
            <br />
            Invested: ₹{i.invested}, Current: ₹{i.currentValue}, Returns: ₹{i.returns}
          </div>
        ))
      )}
    </div>
  );
}
