import { useState } from "react";
import API from "../../api/axios";
import { useAuth } from "../../context/AuthContext";

export default function Signup() {
  const { login } = useAuth();
  const [form, setForm] = useState({ name: "", email: "", password: "", panNumber: "" });
  const [kycDoc, setKycDoc] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = new FormData();
      Object.entries(form).forEach(([k, v]) => data.append(k, v));
      if (kycDoc) data.append("kycDoc", kycDoc);
      const res = await API.post("/auth/signup", data);
      login(res.data);
    } catch (err) {
      alert(err.response?.data?.message || "Signup failed");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input placeholder="Name" onChange={(e) => setForm({ ...form, name: e.target.value })} />
      <input placeholder="Email" onChange={(e) => setForm({ ...form, email: e.target.value })} />
      <input type="password" placeholder="Password" onChange={(e) => setForm({ ...form, password: e.target.value })} />
      <input placeholder="PAN Number" onChange={(e) => setForm({ ...form, panNumber: e.target.value })} />
      <input type="file" onChange={(e) => setKycDoc(e.target.files[0])} />
      <button type="submit">Signup</button>
    </form>
  );
}
