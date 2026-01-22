import { useEffect, useState, useCallback } from "react";
import API from "../utils/axiosConfig";

export default function UserDashboard() {
  const [userAdoptions, setUserAdoptions] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchUserAdoptions = useCallback(async () => {
    try {
      setLoading(true);
      const res = await API.get("/adoptions/user");
      setUserAdoptions(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.error("Fetch adoptions error:", err);
      setUserAdoptions([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchUserAdoptions();
  }, [fetchUserAdoptions]);

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case "pending":
        return "#f39c12";
      case "approved":
        return "#2ecc71";
      case "rejected":
        return "#e74c3c";
      default:
        return "#34495e";
    }
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
      <h1 style={{ textAlign: "center", marginBottom: "20px" }}>
        🐾 Your Adoption Requests
      </h1>

      {loading ? (
        <p>Loading adoption requests...</p>
      ) : userAdoptions.length === 0 ? (
        <p>No adoption requests yet.</p>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
            gap: "20px",
          }}
        >
          {userAdoptions.map((app) => (
            <div
              key={app._id}
              style={{
                border: "1px solid #ccc",
                borderRadius: "12px",
                padding: "16px",
                boxShadow: "0 6px 12px rgba(0,0,0,0.1)",
                background: "#fff",
                textAlign: "center",
              }}
            >
              {app.pet?.image && (
                <img
                  src={`http://localhost:5000/uploads/${app.pet.image}`}
                  alt={app.pet.name}
                  style={{
                    width: "100%",
                    borderRadius: "12px",
                    marginBottom: "10px",
                  }}
                />
              )}

              <h3>{app.pet?.name || "Unknown Pet"}</h3>
              <p>Breed: {app.pet?.breed || "N/A"}</p>
              <p>Type: {app.pet?.type || "N/A"}</p>
              <p>Age: {app.pet?.age || "N/A"} years</p>
              <p>
                Status:{" "}
                <span
                  style={{
                    color: "#fff",
                    backgroundColor: getStatusColor(app.status),
                    padding: "4px 10px",
                    borderRadius: "12px",
                    fontWeight: "bold",
                    fontSize: "0.85rem",
                  }}
                >
                  {app.status}
                </span>
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
