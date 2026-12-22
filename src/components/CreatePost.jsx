import { useState } from "react";
import { X, Send } from "lucide-react";
import { categories } from "../data/community";

export default function CreatePost({
  onClose,
  onSubmit,
  defaultCategory,
}) {
  const [form, setForm] = useState({
    category: defaultCategory || "Request Help",
    title: "",
    description: "",
    location: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !form.title.trim() ||
      !form.description.trim() ||
      !form.location.trim()
    ) {
      alert("Please fill all the fields.");
      return;
    }

    onSubmit({
      ...form,
      title: form.title.trim(),
      description: form.description.trim(),
      location: form.location.trim(),
    });
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <section
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-header">
          <div>
            <h2 id="modal-title">Create a Community Post</h2>
            <p>Make a difference in your community.</p>
          </div>

          <button
            className="icon-button"
            onClick={onClose}
            aria-label="Close form"
          >
            <X size={23} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <label>Category</label>
          <select
            name="category"
            value={form.category}
            onChange={handleChange}
          >
            {categories.map((item) => (
              <option key={item.name}>{item.name}</option>
            ))}
          </select>

          <label htmlFor="post-title">Post Title</label>
          <input
            id="post-title"
            name="title"
            placeholder="Enter a suitable title"
            value={form.title}
            onChange={handleChange}
            maxLength={100}
            required
          />

          <label htmlFor="post-description">Description</label>
          <textarea
            id="post-description"
            name="description"
            placeholder="Describe your request or contribution..."
            value={form.description}
            onChange={handleChange}
            rows={4}
            maxLength={1000}
            required
          />

          <label htmlFor="post-location">Location</label>
          <input
            id="post-location"
            name="location"
            placeholder="Enter your area or college"
            value={form.location}
            onChange={handleChange}
            maxLength={100}
            required
          />

          <div className="form-actions">
            <button
              type="button"
              className="secondary-btn"
              onClick={onClose}
            >
              Cancel
            </button>

            <button type="submit" className="primary-btn">
              <Send size={17} />
              Publish Post
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}