import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../utils/axiosConfig";

export default function EditPet() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [pet, setPet] = useState({});
  const [imageFile, setImageFile] = useState(null); 
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchPet();
  }, [id]);

  const fetchPet = async () => {
    try {
      const res = await API.get(`/pets/${id}`);
      setPet(res.data);
    } catch (err) {
      console.error(err);
      alert("Failed to fetch pet data");
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const formData = new FormData();
      formData.append("name", pet.name);
      formData.append("type", pet.type);
      formData.append("breed", pet.breed);
      formData.append("age", pet.age);
      formData.append("status", pet.status || "Available");

      if (imageFile) formData.append("image", imageFile);

      await API.put(`/pets/${id}`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      alert("Pet updated successfully!");
      navigate("/admin");
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Update failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <form style={styles.card} onSubmit={handleUpdate}>
        <h2 style={styles.title}>Edit Pet 🐾</h2>

        <input type="text" placeholder="Pet Name" value={pet.name || ""} onChange={e => setPet({ ...pet, name: e.target.value })} style={styles.input} />
        <input type="text" placeholder="Type (Dog/Cat)" value={pet.type || ""} onChange={e => setPet({ ...pet, type: e.target.value })} style={styles.input} />
        <input type="text" placeholder="Breed" value={pet.breed || ""} onChange={e => setPet({ ...pet, breed: e.target.value })} style={styles.input} />
        <input type="number" placeholder="Age (years)" value={pet.age || ""} onChange={e => setPet({ ...pet, age: e.target.value })} style={styles.input} />

        {pet.image && !imageFile && (
          <img src={`http://localhost:5000/uploads/${pet.image}`} alt={pet.name} style={{ width: "100%", borderRadius: 6, marginBottom: 10 }} />
        )}

        <input type="file" accept="image/*" onChange={e => setImageFile(e.target.files[0])} style={styles.input} />

        <select value={pet.status || "Available"} onChange={e => setPet({ ...pet, status: e.target.value })} style={styles.input}>
          <option value="Available">Available</option>
          <option value="Adopted">Adopted</option>
        </select>

        <button style={styles.button} disabled={loading}>
          {loading ? "Updating..." : "Update Pet"}
        </button>
      </form>
    </div>
  );
}

const styles = {
  container: { minHeight: "100vh", display: "flex", justifyContent: "center", alignItems: "center", background: "#f1f2f6" },
  card: { background: "#fff", padding: 30, borderRadius: 12, width: 350, display: "flex", flexDirection: "column", gap: 10 },
  title: { textAlign: "center", marginBottom: 15, color: "#2c3e50" },
  input: { padding: 10, borderRadius: 8, border: "1px solid #ccc", fontSize: 16 },
  button: { padding: 12, backgroundColor: "#f39c12", color: "#fff", border: "none", borderRadius: 8, cursor: "pointer", marginTop: 10 },
};
