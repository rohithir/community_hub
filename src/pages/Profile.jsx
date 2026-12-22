
import { useState } from "react";
import {
  UserRound,
  Mail,
  MapPin,
  CalendarDays,
  Save,
  FileText,
  Activity,
  CircleCheck,
} from "lucide-react";

import { supabase } from "../lib/supabase";

export default function Profile({ user, posts }) {
  const [form, setForm] = useState({
    full_name: user.user_metadata?.full_name || "",
    location: user.user_metadata?.location || "",
    bio: user.user_metadata?.bio || "",
  });

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const myPosts = posts.filter(
    (post) => post.user_id === user.id
  );

  const activePosts = myPosts.filter(
    (post) => post.status === "Active"
  ).length;

  const resolvedPosts = myPosts.filter(
    (post) => post.status === "Resolved"
  ).length;

  const initials =
    user.user_metadata?.full_name
      ?.trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((word) => word.charAt(0))
      .join("")
      .toUpperCase() || "CM";

  const handleChange = (e) => {
    setForm((previous) => ({
      ...previous,
      [e.target.name]: e.target.value,
    }));

    setSuccess("");
    setError("");
  };

  const handleSave = async (e) => {
    e.preventDefault();

    if (saving) return;

    setError("");
    setSuccess("");

    if (!form.full_name.trim()) {
      setError("Full name cannot be empty.");
      return;
    }

    setSaving(true);

    try {
      const updatedProfile = {
        full_name: form.full_name.trim(),
        location: form.location.trim(),
        bio: form.bio.trim(),
      };

      const { error } = await supabase.auth.updateUser({
        data: updatedProfile,
      });

      if (error) throw error;

      setForm(updatedProfile);
      setSuccess("Profile updated successfully!");
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const stats = [
    {
      label: "My Posts",
      value: myPosts.length,
      icon: FileText,
      color: "#2563eb",
    },
    {
      label: "Active Posts",
      value: activePosts,
      icon: Activity,
      color: "#ea580c",
    },
    {
      label: "Resolved Posts",
      value: resolvedPosts,
      icon: CircleCheck,
      color: "#059669",
    },
  ];

  return (
    <>
      <div className="page-heading">
        <h1>My Profile</h1>
        <p>Manage your account and personal information.</p>
      </div>

      <div className="profile-banner">
        <div className="profile-avatar">
          {initials}
        </div>

        <div className="profile-details">
          <h2>
            {user.user_metadata?.full_name ||
              "Community Member"}
          </h2>

          <p>CommunityHub Member</p>

          <span>
            <CalendarDays size={15} />

            Joined{" "}
            {new Date(user.created_at).toLocaleDateString(
              "en-IN",
              {
                day: "numeric",
                month: "long",
                year: "numeric",
              }
            )}
          </span>
        </div>
      </div>

      <div className="profile-stats">
        {stats.map(({ label, value, icon: Icon, color }) => (
          <div className="stat-card" key={label}>
            <div
              className="stat-icon"
              style={{
                color,
                backgroundColor: `${color}15`,
              }}
            >
              <Icon size={23} />
            </div>

            <div>
              <p>{label}</p>
              <h2>{value}</h2>
            </div>
          </div>
        ))}
      </div>

      <section className="profile-form-card">
        <div className="section-heading">
          <h2>Personal Information</h2>
          <p>Update your CommunityHub profile.</p>
        </div>

        {error && (
          <div className="auth-error" role="alert">
            {error}
          </div>
        )}

        {success && (
          <div className="auth-success" role="status">
            {success}
          </div>
        )}

        <form onSubmit={handleSave}>
          <div className="profile-form-grid">
            <div className="profile-field">
              <label htmlFor="full-name">
                <UserRound size={16} />
                Full Name
              </label>

              <input
                id="full-name"
                name="full_name"
                value={form.full_name}
                onChange={handleChange}
                placeholder="Enter your full name"
                maxLength={80}
                required
              />
            </div>

            <div className="profile-field">
              <label htmlFor="profile-email">
                <Mail size={16} />
                Email Address
              </label>

              <input
                id="profile-email"
                type="email"
                value={user.email || ""}
                readOnly
              />

              <small>
                Your registered account email.
              </small>
            </div>

            <div className="profile-field">
              <label htmlFor="profile-location">
                <MapPin size={16} />
                Location
              </label>

              <input
                id="profile-location"
                name="location"
                value={form.location}
                onChange={handleChange}
                placeholder="Enter your city or area"
                maxLength={100}
              />
            </div>
          </div>

          <div className="profile-field">
            <label htmlFor="profile-bio">About Me</label>

            <textarea
              id="profile-bio"
              name="bio"
              value={form.bio}
              onChange={handleChange}
              placeholder="Tell us a little about yourself..."
              rows={5}
              maxLength={300}
            />

            <small>
              {form.bio.length}/300 characters
            </small>
          </div>

          <div className="profile-form-actions">
            <button
              className="primary-btn"
              type="submit"
              disabled={saving}
            >
              <Save size={17} />

              {saving ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </form>
      </section>
    </>
  );
}
