import {
  Handshake,
  LayoutDashboard,
  User,
  X,
} from "lucide-react";
import { categories } from "../data/community";

export default function Sidebar({
  page,
  setPage,
  open,
  setOpen,
}) {
  const navigate = (name) => {
    setPage(name);
    setOpen(false);
  };

  const NavItem = ({ name, icon: Icon }) => (
    <button
      className={`nav-item ${page === name ? "active" : ""}`}
      onClick={() => navigate(name)}
    >
      <Icon size={19} />
      <span>{name}</span>
    </button>
  );

  return (
    <aside className={`sidebar ${open ? "sidebar-open" : ""}`}>
      <div className="brand">
        <div className="brand-icon">
          <Handshake size={25} />
        </div>

        <div>
          <h2>CommunityHub</h2>
          <small>Connect. Help. Empower.</small>
        </div>

        <button
          className="icon-button mobile-close"
          onClick={() => setOpen(false)}
          aria-label="Close menu"
        >
          <X size={20} />
        </button>
      </div>

      <nav>
        <p className="nav-label">OVERVIEW</p>

        <NavItem
          name="Dashboard"
          icon={LayoutDashboard}
        />

        <p className="nav-label">COMMUNITY</p>

        {categories.map((category) => (
          <NavItem
            key={category.name}
            name={category.name}
            icon={category.icon}
          />
        ))}

        <p className="nav-label">PERSONAL</p>

        <NavItem name="My Posts" icon={User} />
        <NavItem name="My Profile" icon={User} />
      </nav>

      <div className="sidebar-footer">
        <strong>CommunityHub</strong>
        <p>College Project · v1.0</p>
      </div>
    </aside>
  );
}