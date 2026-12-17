import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

axios.defaults.withCredentials = true;

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

const perksList = [
  { label: "Wi-Fi", value: "wifi" },
  { label: "Free Parking", value: "parking" },
  { label: "TV", value: "tv" },
  { label: "Air Conditioning", value: "ac" },
  { label: "Kitchen", value: "kitchen" },
  { label: "Swimming Pool", value: "pool" },
];

export default function PlacesFormPage() {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = Boolean(id);

  const [formData, setFormData] = useState({
    title: "",
    address: "",
    description: "",
    perks: [],
    extraInfo: "",
    maxGuests: 2,
    price: "",
  });

  const [photos, setPhotos] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [pageLoading, setPageLoading] = useState(isEdit);

  // in edit mode, load the old values of the place
  useEffect(() => {
    if (!id) return;

    const loadPlace = async () => {
      try {
        setPageLoading(true);
        setError("");

        const { data } = await axios.get(`${API_URL}/places/${id}`);
        const place = data.place;

        setFormData({
          title: place.title || "",
          address: place.address || "",
          description: place.description || "",
          perks: Array.isArray(place.perks) ? place.perks : [],
          extraInfo: place.extraInfo || "",
          maxGuests: place.maxGuest || 2,
          price: place.price || "",
        });

        setPhotos(Array.isArray(place.photos) ? place.photos : []);
      } catch (err) {
        setError(
          err.response?.data?.message || "Could not load this property."
        );
      } finally {
        setPageLoading(false);
      }
    };

    loadPlace();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((previous) => ({ ...previous, [name]: value }));
  };

  const handlePerk = (perk) => {
    setFormData((previous) => ({
      ...previous,
      perks: previous.perks.includes(perk)
        ? previous.perks.filter((item) => item !== perk)
        : [...previous.perks, perk],
    }));
  };

  // upload the selected files to the server (Cloudinary)
  const handlePhotoChange = async (e) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    setError("");

    try {
      setUploading(true);

      const data = new FormData();
      files.forEach((file) => data.append("photos", file));

      const response = await axios.post(`${API_URL}/upload`, data, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      // response.data is a list of Cloudinary links
      setPhotos((previous) => [...previous, ...response.data]);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Photo upload failed. Please log in and try again."
      );
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  const removePhoto = (link) => {
    setPhotos((previous) => previous.filter((item) => item !== link));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");

    if (
      !formData.title.trim() ||
      !formData.address.trim() ||
      !formData.description.trim() ||
      !formData.price
    ) {
      setError("Please fill in all required fields.");
      return;
    }

    if (Number(formData.price) <= 0) {
      setError("Please enter a valid price.");
      return;
    }

    if (Number(formData.maxGuests) < 1) {
      setError("Maximum guests must be at least 1.");
      return;
    }

    const body = {
      title: formData.title,
      address: formData.address,
      addedPhotos: photos,
      description: formData.description,
      perks: formData.perks,
      extraInfo: formData.extraInfo,
      maxGuests: Number(formData.maxGuests),
      price: Number(formData.price),
    };

    try {
      setLoading(true);

      if (isEdit) {
        await axios.put(`${API_URL}/places/update-place/${id}`, body);
        setMessage("Property updated successfully!");
      } else {
        await axios.post(`${API_URL}/places/add-place`, body);
        setMessage("Property saved successfully!");
      }

      setTimeout(() => navigate("/account/places"), 1200);
    } catch (err) {
      setError(
        err.response?.data?.message || "Could not save property. Please log in."
      );
    } finally {
      setLoading(false);
    }
  };

  if (pageLoading) {
    return (
      <div style={styles.container}>
        <p>Loading property...</p>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1>{isEdit ? "Edit Your Property" : "Add Your Property"}</h1>
        <p>
          {isEdit
            ? "Update the details of your property."
            : "Share your space with guests and start hosting."}
        </p>
      </div>

      <form onSubmit={handleSubmit} style={styles.form}>
        <section style={styles.section}>
          <h2>Property Information</h2>

          <label style={styles.label}>Property Name *</label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Example: Beautiful Beach House"
            style={styles.input}
          />

          <label style={styles.label}>Address *</label>
          <input
            type="text"
            name="address"
            value={formData.address}
            onChange={handleChange}
            placeholder="Example: Nainital, India"
            style={styles.input}
          />

          <label style={styles.label}>Photos</label>
          <input
            type="file"
            accept="image/*"
            multiple
            onChange={handlePhotoChange}
            disabled={uploading}
            style={styles.input}
          />
          {uploading && <p style={styles.helper}>Uploading photo...</p>}

          {photos.length > 0 && (
            <div style={styles.previewGrid}>
              {photos.map((link) => (
                <div key={link} style={styles.previewItem}>
                  <img src={link} alt="Property" style={styles.preview} />
                  <button
                    type="button"
                    onClick={() => removePhoto(link)}
                    style={styles.removeButton}
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
          )}

          <label style={styles.label}>Description *</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Describe your property..."
            rows="5"
            style={styles.textarea}
          />
        </section>

        <section style={styles.section}>
          <h2>Property Facilities</h2>
          <div style={styles.perksGrid}>
            {perksList.map((perk) => (
              <label key={perk.value} style={styles.perk}>
                <input
                  type="checkbox"
                  checked={formData.perks.includes(perk.value)}
                  onChange={() => handlePerk(perk.value)}
                />
                {perk.label}
              </label>
            ))}
          </div>
        </section>

        <section style={styles.section}>
          <h2>Additional Information</h2>
          <textarea
            name="extraInfo"
            value={formData.extraInfo}
            onChange={handleChange}
            placeholder="Check-in instructions or other details..."
            rows="4"
            style={styles.textarea}
          />
        </section>

        <section style={styles.section}>
          <h2>Pricing and Guests</h2>

          <label style={styles.label}>Price per night (₹) *</label>
          <input
            type="number"
            name="price"
            min="1"
            value={formData.price}
            onChange={handleChange}
            placeholder="Enter price"
            style={styles.input}
          />

          <label style={styles.label}>Maximum guests</label>
          <input
            type="number"
            name="maxGuests"
            min="1"
            value={formData.maxGuests}
            onChange={handleChange}
            style={styles.input}
          />
        </section>

        {error && <p style={styles.error}>{error}</p>}
        {message && <p style={styles.success}>{message}</p>}

        <button
          type="submit"
          style={styles.submitButton}
          disabled={loading || uploading}
        >
          {loading
            ? "Saving..."
            : isEdit
            ? "Save Changes"
            : "Save Property"}
        </button>
      </form>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "850px",
    margin: "40px auto",
    padding: "20px",
    fontFamily: "Arial, sans-serif",
    color: "#222",
  },
  header: { marginBottom: "30px" },
  form: { display: "flex", flexDirection: "column", gap: "25px" },
  section: { border: "1px solid #eee", borderRadius: "12px", padding: "25px" },
  label: {
    display: "block",
    fontWeight: "bold",
    marginTop: "20px",
    marginBottom: "8px",
    fontSize: "14px",
  },
  input: {
    width: "100%",
    boxSizing: "border-box",
    padding: "13px",
    border: "1px solid #ccc",
    borderRadius: "7px",
    fontSize: "15px",
  },
  textarea: {
    width: "100%",
    boxSizing: "border-box",
    padding: "13px",
    border: "1px solid #ccc",
    borderRadius: "7px",
    fontSize: "15px",
    resize: "vertical",
  },
  helper: { color: "#717171", fontSize: "13px", marginTop: "8px" },
  previewGrid: {
    display: "flex",
    flexWrap: "wrap",
    gap: "15px",
    marginTop: "15px",
  },
  previewItem: { width: "160px" },
  preview: {
    width: "160px",
    height: "110px",
    objectFit: "cover",
    borderRadius: "8px",
    display: "block",
  },
  removeButton: {
    marginTop: "6px",
    background: "#fff",
    color: "#d93025",
    border: "1px solid #d93025",
    borderRadius: "6px",
    padding: "4px 10px",
    cursor: "pointer",
    fontSize: "12px",
  },
  perksGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
    gap: "15px",
    marginTop: "20px",
  },
  perk: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    padding: "12px",
    border: "1px solid #ddd",
    borderRadius: "8px",
    cursor: "pointer",
  },
  error: {
    color: "#d93025",
    background: "#fdecea",
    padding: "12px",
    borderRadius: "8px",
  },
  success: {
    color: "#168044",
    background: "#e6f7ed",
    padding: "12px",
    borderRadius: "8px",
  },
  submitButton: {
    padding: "15px",
    background: "#ff385c",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    fontSize: "16px",
    fontWeight: "bold",
    cursor: "pointer",
  },
};