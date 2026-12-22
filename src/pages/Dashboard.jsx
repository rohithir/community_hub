import {
  LayoutGrid,
  HandHeart,
  Gift,
  CircleCheck,
  ArrowRight,
  Plus,
} from "lucide-react";
import { categories } from "../data/community";

export default function Dashboard({
  posts,
  setPage,
  onCreate,
}) {
  const stats = [
    {
      label: "Total Posts",
      value: posts.length,
      icon: LayoutGrid,
      color: "#2563eb",
    },
    {
      label: "Active Requests",
      value: posts.filter(
        (p) =>
          p.category === "Request Help" &&
          p.status === "Active"
      ).length,
      icon: HandHeart,
      color: "#ea580c",
    },
    {
      label: "Donation Posts",
      value: posts.filter(
        (p) =>
          p.category === "Food Donation" ||
          p.category === "Item Donation"
      ).length,
      icon: Gift,
      color: "#9333ea",
    },
    {
      label: "Resolved Posts",
      value: posts.filter(
        (p) => p.status === "Resolved"
      ).length,
      icon: CircleCheck,
      color: "#059669",
    },
  ];

  return (
    <>
      <div className="page-heading">
        <h1>Dashboard</h1>
        <p>Welcome to your community workspace.</p>
      </div>

      <section className="hero">
        <span className="hero-label">COMMUNITY TOGETHER</span>

        <h1>Together, we make a difference.</h1>

        <p>
          Connect with people, share resources and contribute
          towards a stronger and more caring community.
        </p>

        <button className="hero-btn" onClick={onCreate}>
          <Plus size={19} />
          Make a Contribution
        </button>
      </section>

      <section className="stats-grid">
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
      </section>

      <div className="section-heading">
        <h2>Explore Community</h2>
        <p>Discover ways to help and connect.</p>
      </div>

      <section className="categories-grid">
        {categories.map(({ name, icon: Icon, color }) => (
          <button
            className="category-card"
            key={name}
            onClick={() => setPage(name)}
          >
            <div
              className="category-icon"
              style={{
                color,
                backgroundColor: `${color}15`,
              }}
            >
              <Icon size={25} />
            </div>

            <h3>{name}</h3>

            <span>
              {posts.filter((p) => p.category === name).length}
              {" posts"}
              <ArrowRight size={15} />
            </span>
          </button>
        ))}
      </section>
    </>
  );
}