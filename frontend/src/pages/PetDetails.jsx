import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

export default function PetDetails({ token }) {
  const { id } = useParams();
  const [pet, setPet] = useState({});
  const [message, setMessage] = useState("");

  useEffect(() => {
    const fetchPet = async () => {
      const res = await axios.get(`http://localhost:5000/api/pets/${id}`);
      setPet(res.data);
    };
    fetchPet();
  }, [id]);

  const applyAdoption = async () => {
    try {
      await axios.post(
        "http://localhost:5000/api/adoptions/apply",
        { petId: id },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setMessage("Adoption request sent!");
    } catch (err) {
      setMessage(err.response?.data?.message || "Error applying");
    }
  };

  return (
    <div>
      <h2>{pet.name}</h2>
      <p>{pet.breed}</p>
      <p>{pet.type}</p>
      <p>{pet.age} years</p>
      <p>{pet.gender}</p>
      <p>{pet.description}</p>
      <p>Status: {pet.status}</p>
      {pet.status === "Available" && <button onClick={applyAdoption}>Adopt</button>}
      {message && <p>{message}</p>}
    </div>
  );
}
