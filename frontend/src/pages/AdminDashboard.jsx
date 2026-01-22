import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../utils/axiosConfig";

export default function AdminDashboard() {
  const [adoptions, setAdoptions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [updatingId, setUpdatingId] = useState(null);

  const fetchAdoptions = async () => {
    try {
      setLoading(true);
      const res = await API.get("/adoptions");
      setAdoptions(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.error("Fetch adoptions error:", err);
      setAdoptions([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAdoptions();
  }, []);

  const updateStatus = async (id, status) => {
    if (!window.confirm(`Mark this request as ${status}?`)) return;
    try {
      setUpdatingId(id);
      await API.put(`/adoptions/${id}`, { status });
      fetchAdoptions();
    } catch (err) {
      console.error("Update status error:", err);
      alert("Failed to update status");
    } finally {
      setUpdatingId(null);
    }
  };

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
      <h1 style={{ textAlign: "center", marginBottom: "20px" }}>Admin Dashboard</h1>

      <Link to="/admin/add-pet">
        <button
          style={{
            marginBottom: "20px",
            padding: "10px 20px",
            backgroundColor: "#3498db",
            color: "#fff",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          Add New Pet
        </button>
      </Link>

      {loading ? (
        <p>Loading adoption requests...</p>
      ) : adoptions.length === 0 ? (
        <p>No adoption requests yet.</p>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
            gap: "20px",
          }}
        >
          {adoptions.map((app) => (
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
              {/* Pet Image */}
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
              <p>User: {app.user?.name || "N/A"}</p>
              <p>Email: {app.user?.email || "N/A"}</p>
              <p>Breed: {app.pet?.breed || "N/A"}</p>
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

              {app.status.toLowerCase() === "pending" && (
                <div style={{ marginTop: "10px", display: "flex", gap: "10px" }}>
                  <button
                    onClick={() => updateStatus(app._id, "Approved")}
                    disabled={updatingId === app._id}
                    style={{
                      flex: 1,
                      padding: "8px",
                      backgroundColor: "#2ecc71",
                      color: "#fff",
                      border: "none",
                      borderRadius: "6px",
                      cursor: updatingId === app._id ? "not-allowed" : "pointer",
                    }}
                  >
                    Approve
                  </button>
                  <button
                    onClick={() => updateStatus(app._id, "Rejected")}
                    disabled={updatingId === app._id}
                    style={{
                      flex: 1,
                      padding: "8px",
                      backgroundColor: "#e74c3c",
                      color: "#fff",
                      border: "none",
                      borderRadius: "6px",
                      cursor: updatingId === app._id ? "not-allowed" : "pointer",
                    }}
                  >
                    Reject
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
