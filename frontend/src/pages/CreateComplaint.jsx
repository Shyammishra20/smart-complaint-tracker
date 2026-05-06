import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import Navbar from "../components/Navbar";

const CreateComplaint = () => {
  const [form, setForm] = useState({
    title: "",
    description: "",
    category: "General",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.title || !form.description) {
      setError("All fields are required");
      return;
    }

    try {
      setLoading(true);

      await API.post("/complaints", form);

      navigate("/dashboard");
    } catch (err) {
      console.error(err);
      setError("Failed to create complaint");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />

      <div style={styles.container}>
        <h2>Create Complaint</h2>

        {error && <p style={styles.error}>{error}</p>}

        <form onSubmit={handleSubmit} style={styles.form}>
          <input
            type="text"
            name="title"
            placeholder="Enter complaint title"
            value={form.title}
            onChange={handleChange}
            required
            style={styles.input}
          />

          <textarea
            name="description"
            placeholder="Enter complaint description"
            value={form.description}
            onChange={handleChange}
            required
            style={styles.textarea}
          />

          <select
            name="category"
            value={form.category}
            onChange={handleChange}
            style={styles.select}
          >
            <option>General</option>
            <option>Technical</option>
            <option>Billing</option>
            <option>Electrical</option>
            <option>WiFi</option>
          </select>

          <button type="submit" style={styles.button} disabled={loading}>
            {loading ? "Submitting..." : "Submit Complaint"}
          </button>
        </form>
      </div>
    </>
  );
};

const styles = {
  container: {
    maxWidth: "600px",
    margin: "auto",
    padding: "20px",
    color: "white",
  },

  form: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },

  input: {
    padding: "12px",
    borderRadius: "6px",
    border: "1px solid #ccc",
  },

  textarea: {
    padding: "12px",
    minHeight: "120px",
    borderRadius: "6px",
    border: "1px solid #ccc",
  },

  select: {
    padding: "12px",
    borderRadius: "6px",
  },

  button: {
    padding: "12px",
    background: "#3b82f6",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  },

  error: {
    color: "red",
  },
};

export default CreateComplaint;