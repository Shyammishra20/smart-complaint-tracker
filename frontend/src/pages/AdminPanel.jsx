import { useEffect, useState } from "react";
import API from "../services/api";
import Navbar from "../components/Navbar";

const AdminPanel = () => {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAllComplaints();
  }, []);

  const fetchAllComplaints = async () => {
    try {
      setLoading(true);

      const res = await API.get("/complaints");

      setComplaints(res.data.data || []);
    } catch (error) {
      console.error("Failed to fetch complaints:", error);
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (id, status) => {
    try {
      await API.put(`/complaints/status/${id}`, { status });

      fetchAllComplaints();
    } catch (error) {
      console.error("Status update failed:", error);
    }
  };

  return (
    <>
      <Navbar />

      <div style={styles.container}>
        <h2>Admin Dashboard</h2>

        {loading ? (
          <p>Loading complaints...</p>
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

              <select
                value={c.status}
                onChange={(e) =>
                  updateStatus(c._id, e.target.value)
                }
                style={styles.select}
              >
                <option>Pending</option>
                <option>In Progress</option>
                <option>Resolved</option>
              </select>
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
    maxWidth: "900px",
    margin: "auto",
    color: "white",
  },

  card: {
    background: "#1f2937",
    padding: "15px",
    borderRadius: "8px",
    marginBottom: "15px",
    border: "1px solid #374151",
  },

  select: {
    marginTop: "10px",
    padding: "8px",
    borderRadius: "5px",
  },
};

export default AdminPanel;