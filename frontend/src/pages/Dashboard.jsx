import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import Navbar from "../components/Navbar";

const Dashboard = () => {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  // Fetch complaints
  useEffect(() => {
    fetchComplaints();
  }, []);

  const fetchComplaints = async () => {
    try {
      setLoading(true);

      const res = await API.get("/complaints/my");

      setComplaints(res.data.data || []);
    } catch (err) {
      console.error("Dashboard Error:", err);
      setError("Failed to load complaints");
    } finally {
      setLoading(false);
    }
  };

  // Delete complaint
  const handleDelete = async (id) => {
    try {
      await API.delete(`/complaints/${id}`);

      // Refresh complaint list
      fetchComplaints();
    } catch (err) {
      console.error("Delete Error:", err);
      alert("Failed to delete complaint");
    }
  };

  return (
    <>
      <Navbar />

      <div style={styles.container}>
        <div style={styles.topBar}>
          <h2>My Complaints</h2>

          <button
            style={styles.createBtn}
            onClick={() => navigate("/create")}
          >
            + Create Complaint
          </button>
        </div>

        {loading ? (
          <p>Loading complaints...</p>
        ) : error ? (
          <p style={styles.error}>{error}</p>
        ) : complaints.length === 0 ? (
          <p>No complaints found</p>
        ) : (
          complaints.map((c) => (
            <div key={c._id} style={styles.card}>
              <h3>{c.title}</h3>

              <p>
                <strong>Description:</strong> {c.description}
              </p>

              <p>
                <strong>Category:</strong> {c.category}
              </p>

              <p>
                <strong>Priority:</strong> {c.priority}
              </p>

              <p>
                <strong>Status:</strong> {c.status}
              </p>

              <button
                style={styles.deleteBtn}
                onClick={() => handleDelete(c._id)}
              >
                Delete
              </button>
            </div>
          ))
        )}
      </div>
    </>
  );
};

const styles = {
  container: {
    padding: "20px",
    maxWidth: "800px",
    margin: "auto",
    color: "white",
  },

  topBar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "20px",
  },

  createBtn: {
    padding: "10px 14px",
    background: "#3b82f6",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  },

  card: {
    background: "#1f2937",
    padding: "15px",
    borderRadius: "8px",
    marginBottom: "15px",
    border: "1px solid #374151",
  },

  deleteBtn: {
    marginTop: "10px",
    padding: "8px 12px",
    background: "#ef4444",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },

  error: {
    color: "red",
  },
};

export default Dashboard;