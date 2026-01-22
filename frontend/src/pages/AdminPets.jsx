import axios from "axios";
import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";

export default function AdminPets() {
  const [pets, setPets] = useState([]);
  const { user } = useAuth();
  const [loadingIds, setLoadingIds] = useState([]);
  const token = localStorage.getItem("token");

  if (!user || user.role !== "admin") {
    return <p style={{ textAlign: "center", marginTop: "50px" }}>Access denied. Admins only.</p>;
  }

  useEffect(() => {
    fetchPets();
  }, []);

  const fetchPets = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/pets");
      setPets(res.data.pets || res.data);
    } catch (err) {
      console.error("Fetch pets error:", err.response?.data || err.message);
      alert("Failed to fetch pets");
    }
  };

  const deletePet = async (id) => {
    if (!window.confirm("Delete this pet?")) return;
    setLoadingIds(prev => [...prev, id]);
    try {
      await axios.delete(`http://localhost:5000/api/pets/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchPets();
    } catch (err) {
      alert("Failed to delete pet");
    } finally {
      setLoadingIds(prev => prev.filter(x => x !== id));
    }
  };

  const updateStatus = async (id, status) => {
    setLoadingIds(prev => [...prev, id]);
    try {
      await axios.put(
        `http://localhost:5000/api/pets/${id}`,
        { status },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      fetchPets();
    } catch (err) {
      alert("Failed to update status");
    } finally {
      setLoadingIds(prev => prev.filter(x => x !== id));
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Manage Pets</h2>
      {pets.map((pet) => (
        <div key={pet._id} style={{ border: "1px solid #ccc", padding: 10, marginBottom: 10, borderRadius: 8 }}>
          {pet.image && <img src={pet.image} alt={pet.name} style={{ width: 100, height: 100, objectFit: "cover", borderRadius: 8 }} />}
          <h3>{pet.name}</h3>
          <p>Status: {pet.status}</p>

          <div style={{ marginTop: 10, display: "flex", gap: "10px", alignItems: "center" }}>
            <select
              value={pet.status}
              onChange={(e) => updateStatus(pet._id, e.target.value)}
              disabled={loadingIds.includes(pet._id)}
            >
              <option value="Available">Available</option>
              <option value="Adopted">Adopted</option>
            </select>

            <button
              onClick={() => deletePet(pet._id)}
              style={{ color: "red", padding: "5px 10px", borderRadius: 5, cursor: loadingIds.includes(pet._id) ? "not-allowed" : "pointer" }}
              disabled={loadingIds.includes(pet._id)}
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
