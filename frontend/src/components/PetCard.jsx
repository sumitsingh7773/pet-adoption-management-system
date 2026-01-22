import { useEffect, useState } from "react";
import API from "../utils/axiosConfig";

export default function PetCard({ pet }) {
  const token = localStorage.getItem("token");
  const [appliedPets, setAppliedPets] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!token) return;

    const fetchApplied = async () => {
      try {
        const res = await API.get("/adoptions/user"); 
        setAppliedPets(res.data || []);
      } catch (err) {
        console.error("Failed to fetch applied pets", err);
      }
    };

    fetchApplied();
  }, [token]);

  const isAlreadyApplied = appliedPets.some((a) => a.pet?._id === pet._id);

  const handleApply = async () => {
    if (!token) return alert("Please login first");
    if (pet.status !== "Available") return alert("Pet not available");

    try {
      setLoading(true);
      await API.post("/adoptions/apply", { petId: pet._id });
      setAppliedPets((prev) => [...prev, { pet }]);
      alert("Adoption request sent!");
    } catch (err) {
      console.error("Apply failed", err);
      alert(err.response?.data?.message || "Failed to apply");
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case "available":
        return "#27ae60";
      case "pending":
        return "#f39c12";
      case "adopted":
      case "approved":
        return "#e74c3c";
      default:
        return "#34495e";
    }
  };

  return (
    <div
      style={{
        background: "#fff",
        borderRadius: "12px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
        overflow: "hidden",
        textAlign: "center",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Pet Image */}
      <div style={{ width: "100%", height: "200px", overflow: "hidden" }}>
        <img
          src={
            pet.image
              ? `http://localhost:5000/uploads/${pet.image}`
              : "/placeholder.png"
          }
          alt={pet.name}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      </div>

      <div style={{ padding: "16px", flexGrow: 1 }}>
        <h3 style={{ margin: "8px 0" }}>{pet.name}</h3>
        <p style={{ margin: "4px 0" }}>Breed: {pet.breed}</p>
        <p style={{ margin: "4px 0" }}>Age: {pet.age} years</p>
        <p
          style={{
            margin: "8px 0",
            fontWeight: "bold",
            color: getStatusColor(pet.status),
          }}
        >
          Status: {pet.status}
        </p>

        {/* Apply Button */}
        {token ? (
          pet.status === "Available" && !isAlreadyApplied ? (
            <button
              onClick={handleApply}
              disabled={loading}
              style={{
                width: "100%",
                padding: "10px",
                backgroundColor: "#2ecc71",
                color: "#fff",
                border: "none",
                borderRadius: "6px",
                cursor: "pointer",
                fontWeight: "bold",
              }}
            >
              {loading ? "Applying..." : "Apply for Adoption"}
            </button>
          ) : isAlreadyApplied ? (
            <button
              disabled
              style={{
                width: "100%",
                padding: "10px",
                backgroundColor: "#95a5a6",
                color: "#fff",
                border: "none",
                borderRadius: "6px",
                cursor: "not-allowed",
                fontWeight: "bold",
              }}
            >
              Already Applied
            </button>
          ) : (
            <button
              disabled
              style={{
                width: "100%",
                padding: "10px",
                backgroundColor: "#e74c3c",
                color: "#fff",
                border: "none",
                borderRadius: "6px",
                cursor: "not-allowed",
                fontWeight: "bold",
              }}
            >
              Not Available
            </button>
          )
        ) : (
          <p style={{ marginTop: "10px", color: "#e67e22" }}>
            Login to apply
          </p>
        )}
      </div>
    </div>
  );
}
