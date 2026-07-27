"use client";
import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import toast from "react-hot-toast";

const categories = ["Books", "Clothes", "Electronics", "Furniture", "Tech Gadgets", "Other"];

export default function ListItemPage() {
  const router = useRouter();
  const fileRef = useRef<HTMLInputElement>(null);

  const [username, setUsername] = useState("");
  const [loading, setLoading] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);
  const [form, setForm] = useState({
    title: "",
    description: "",
    category: "",
    image: null as File | null,
  });

  // check login
  useEffect(() => {
    axios.get("/api/users/me")
      .then((res) => setUsername(res.data.data.username))
      .catch(() => router.push("/login"));
  }, []);

  const handleImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setForm({ ...form, image: file });
    setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async () => {
    if (!form.title || !form.description || !form.category || !form.image) {
      toast.error("Please fill all fields and add an image");
      return;
    }

    try {
      setLoading(true);
      const formData = new FormData();
      formData.append("title", form.title);
      formData.append("description", form.description);
      formData.append("category", form.category);
      formData.append("image", form.image);

      await axios.post("/api/items", formData);
      toast.success("Item submitted for review!");
      router.push("/");
    } catch (error: any) {
      toast.error(error.response?.data?.error || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const inputStyle = {
    width: "100%",
    padding: "0.7rem 1rem",
    border: "1.5px solid oklch(0.88 0.02 80)",
    borderRadius: "10px",
    fontSize: "0.95rem",
    background: "white",
    outline: "none",
    color: "oklch(0.27 0.03 52)",
    boxSizing: "border-box" as const,
    fontFamily: "sans-serif",
  };

  const labelStyle = {
    display: "block" as const,
    fontSize: "0.85rem",
    fontWeight: "600" as const,
    color: "#3E2C1C",
    marginBottom: "0.4rem",
  };

  return (
    <div style={{ minHeight: "100vh", background: "#f5ede0", fontFamily: "sans-serif" }}>

      {/* header */}
      <div style={{
        background: "#3E2C1C",
        padding: "2.5rem 2rem",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "0.75rem",
        textAlign: "center",
      }}>
        <a href="/" style={{ alignSelf: "flex-start", marginLeft: "calc(50% - 350px)", fontSize: "0.82rem", color: "rgba(250,231,214,0.5)", textDecoration: "none" }}>
          ← Back to Home
        </a>
        <span style={{ background: "oklch(0.58 0.15 41)", color: "white", fontSize: "0.72rem", fontWeight: "700", letterSpacing: "0.1em", textTransform: "uppercase" as const, padding: "0.35rem 1.1rem", borderRadius: "999px" }}>
          Give Something Away
        </span>
        <h1 style={{ fontSize: "clamp(1.8rem, 4vw, 2.8rem)", fontWeight: "900", color: "#FAE7D6", margin: 0, lineHeight: 1.2 }}>
          List Your Item
        </h1>
        <p style={{ color: "rgba(250,231,214,0.6)", fontSize: "0.95rem", maxWidth: "480px", margin: 0, lineHeight: 1.7 }}>
          {username ? `Hi ${username} — ` : ""}Share something you no longer need.
          Our stewards will review it before it goes live.
        </p>
      </div>

      {/* form */}
      <div style={{ maxWidth: "600px", margin: "3rem auto", padding: "0 2rem 4rem" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>

          {/* title */}
          <div>
            <label style={labelStyle}>Item Title</label>
            <input
              type="text"
              placeholder="e.g. Stack of Engineering Books"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              style={inputStyle}
            />
          </div>

          {/* category */}
          <div>
            <label style={labelStyle}>Category</label>
            <select
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              style={{ ...inputStyle, cursor: "pointer" }}
            >
              <option value="">Select a category...</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          {/* description */}
          <div>
            <label style={labelStyle}>Description</label>
            <textarea
              placeholder="Describe the item — condition, why you're giving it away, who it might help..."
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              rows={4}
              style={{ ...inputStyle, resize: "vertical" as const }}
            />
          </div>

          {/* image upload */}
          <div>
            <label style={labelStyle}>Photo of the Item</label>
            <div
              onClick={() => fileRef.current?.click()}
              style={{
                width: "100%",
                minHeight: "200px",
                border: "2px dashed oklch(0.88 0.02 80)",
                borderRadius: "12px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                background: "white",
                overflow: "hidden",
                position: "relative",
              }}
            >
              {preview ? (
                <img src={preview} alt="preview" style={{ width: "100%", height: "200px", objectFit: "cover" }} />
              ) : (
                <div style={{ textAlign: "center", padding: "2rem", color: "oklch(0.5 0.03 60)" }}>
                  <p style={{ fontSize: "2rem", margin: "0 0 0.5rem" }}>📷</p>
                  <p style={{ fontSize: "0.9rem", margin: 0, fontWeight: "600" }}>Click to upload a photo</p>
                  <p style={{ fontSize: "0.8rem", margin: "0.25rem 0 0", color: "oklch(0.6 0.03 60)" }}>JPG, PNG up to 10MB</p>
                </div>
              )}
            </div>
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              onChange={handleImage}
              style={{ display: "none" }}
            />
            {preview && (
              <button
                onClick={() => { setPreview(null); setForm({ ...form, image: null }); }}
                style={{ marginTop: "0.5rem", fontSize: "0.8rem", color: "oklch(0.58 0.15 41)", background: "none", border: "none", cursor: "pointer" }}
              >
                Remove photo
              </button>
            )}
          </div>

          {/* notice */}
          <div style={{
            background: "rgba(62,44,28,0.08)",
            borderRadius: "10px",
            padding: "1rem 1.25rem",
            fontSize: "0.82rem",
            color: "#3E2C1C",
            lineHeight: "1.7",
          }}>
            📋 <strong>Before you submit:</strong> By listing this item you confirm it is yours to give,
            is not illegal or stolen, and you agree to Kuru-Kuru's{" "}
            <a href="/guidelines" style={{ color: "oklch(0.58 0.15 41)", fontWeight: "600" }}>community guidelines</a>.
          </div>

          {/* submit button */}
          <button
            onClick={handleSubmit}
            disabled={loading}
            style={{
              width: "100%",
              padding: "0.9rem",
              background: loading ? "oklch(0.88 0.02 80)" : "#3E2C1C",
              color: loading ? "oklch(0.5 0.03 60)" : "white",
              border: "none",
              borderRadius: "999px",
              fontSize: "1rem",
              fontWeight: "700",
              cursor: loading ? "not-allowed" : "pointer",
              transition: "opacity 0.2s ease",
            }}
          >
            {loading ? "Uploading & Submitting..." : "Submit for Review →"}
          </button>

        </div>
      </div>
    </div>
  );
}