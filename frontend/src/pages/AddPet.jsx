import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../utils/axiosConfig";

export default function AddPet() {
  const [name, setName] = useState("");
  const [type, setType] = useState("");
  const [breed, setBreed] = useState("");
  const [age, setAge] = useState("");
  const [status, setStatus] = useState("Available");
  const [imageFile, setImageFile] = useState(null); 
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleAddPet = async (e) => {
    e.preventDefault();
    if (!imageFile) {
      alert("Please select an image for the pet.");
      return;
    }

    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("name", name);
      formData.append("type", type);
      formData.append("breed", breed);
      formData.append("age", age);
      formData.append("status", status);
      formData.append("image", imageFile); 

      await API.post("/pets/add-pet", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      alert("Pet added successfully!");
      navigate("/admin");
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Failed to add pet");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <form style={styles.card} onSubmit={handleAddPet}>
        <h2 style={styles.title}>Add New Pet 🐾</h2>

        <input type="text" placeholder="Pet Name" required value={name} onChange={e => setName(e.target.value)} style={styles.input} />
        <input type="text" placeholder="Type (Dog/Cat)" required value={type} onChange={e => setType(e.target.value)} style={styles.input} />
        <input type="text" placeholder="Breed" required value={breed} onChange={e => setBreed(e.target.value)} style={styles.input} />
        <input type="number" placeholder="Age (years)" required value={age} onChange={e => setAge(e.target.value)} style={styles.input} />

        {/* File Upload */}
        <input type="file" accept="image/*" onChange={e => setImageFile(e.target.files[0])} style={styles.input} />

        <select value={status} onChange={e => setStatus(e.target.value)} style={styles.input}>
          <option value="Available">Available</option>
          <option value="Adopted">Adopted</option>
        </select>

        <button style={styles.button} disabled={loading}>
          {loading ? "Adding..." : "Add Pet"}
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
  button: { padding: 12, backgroundColor: "#27ae60", color: "#fff", border: "none", borderRadius: 8, cursor: "pointer", marginTop: 10 },
};
