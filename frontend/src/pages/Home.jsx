import { useEffect, useState, useCallback } from "react";
import PetCard from "../components/PetCard";
import API from "../utils/axiosConfig";

export default function Home() {
  const [pets, setPets] = useState([]);
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState(search);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);

  const limit = 6;

  // Debounce search input
  useEffect(() => {
    const timeout = setTimeout(() => setDebouncedSearch(search), 500);
    return () => clearTimeout(timeout);
  }, [search]);

  // Fetch pets from backend
  const fetchPets = useCallback(async () => {
    try {
      setLoading(true);
      const res = await API.get("/pets", {
        params: { search: debouncedSearch, page, limit },
      });

      const data = res.data;
      setPets(data.pets || []);
      setTotalPages(data.pages || 1);
    } catch (err) {
      console.error("Fetch pets error:", err);
      setPets([]);
      setTotalPages(1);
    } finally {
      setLoading(false);
    }
  }, [debouncedSearch, page]);

  // Fetch whenever search or page changes
  useEffect(() => {
    fetchPets();
  }, [fetchPets]);

  return (
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
      <h1 style={{ textAlign: "center", marginBottom: "20px" }}>🐾 Pet List</h1>

      {/* Search */}
      <input
        type="text"
        placeholder="Search pets by name or breed..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        autoComplete="off"
        style={{
          width: "100%",
          padding: "10px",
          marginBottom: "20px",
          borderRadius: "8px",
          border: "1px solid #ccc",
          fontSize: "1rem",
        }}
      />

      {/* Pet Grid */}
      {loading ? (
        <p>Loading pets...</p>
      ) : pets.length === 0 ? (
        <p>No pets found.</p>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
            gap: "20px",
          }}
        >
          {pets.map((pet) => (
            <PetCard key={pet._id} pet={pet} />
          ))}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div
          style={{
            marginTop: "30px",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: "10px",
          }}
        >
          <button
            onClick={() => setPage((p) => Math.max(p - 1, 1))}
            disabled={page === 1}
            style={{
              padding: "8px 14px",
              borderRadius: "6px",
              border: "1px solid #ccc",
              cursor: page === 1 ? "not-allowed" : "pointer",
            }}
          >
            Prev
          </button>
          <span>
            Page {page} of {totalPages}
          </span>
          <button
            onClick={() => setPage((p) => Math.min(p + 1, totalPages))}
            disabled={page === totalPages}
            style={{
              padding: "8px 14px",
              borderRadius: "6px",
              border: "1px solid #ccc",
              cursor: page === totalPages ? "not-allowed" : "pointer",
            }}
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}
