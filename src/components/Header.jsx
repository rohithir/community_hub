
import { useState, useEffect } from "react";

import {
  Search,
  Plus,
  Menu,
  CircleUserRound,
  LogOut,
  Sun,
  Moon,
  Monitor,
} from "lucide-react";

import { supabase } from "../lib/supabase";

export default function Header({
  search,
  setSearch,
  onCreate,
  setOpen,
  user,
}) {
  const name =
    user.user_metadata?.full_name || "Community Member";

  // Theme management
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem("communityhub-theme");

    return ["light", "dark", "system"].includes(saved)
      ? saved
      : "system";
  });

  useEffect(() => {
    const systemTheme = window.matchMedia(
      "(prefers-color-scheme: dark)"
    );

    const applyTheme = () => {
      const activeTheme =
        theme === "system"
          ? systemTheme.matches
            ? "dark"
            : "light"
          : theme;

      document.documentElement.setAttribute(
        "data-theme",
        activeTheme
      );
    };

    applyTheme();

    localStorage.setItem("communityhub-theme", theme);

    systemTheme.addEventListener("change", applyTheme);

    return () => {
      systemTheme.removeEventListener("change", applyTheme);
    };
  }, [theme]);

  const ThemeIcon =
    theme === "light"
      ? Sun
      : theme === "dark"
        ? Moon
        : Monitor;

  const logout = async () => {
    const { error } = await supabase.auth.signOut();

    if (error) alert(error.message);
  };

  return (
    <header className="header">
      <button
        className="icon-button mobile-menu"
        onClick={() => setOpen(true)}
        aria-label="Open menu"
      >
        <Menu size={24} />
      </button>

      <div className="search-box">
        <Search size={19} />

        <input
          type="search"
          placeholder="Search community posts..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          aria-label="Search community posts"
        />
      </div>

      <div className="header-actions">

        {/* Theme selector */}

        <div className="theme-selector">
          <ThemeIcon size={18} />

          <select
            value={theme}
            onChange={(e) => setTheme(e.target.value)}
            aria-label="Select application theme"
            title="Change appearance"
          >
            <option value="light">Light</option>
            <option value="dark">Dark</option>
            <option value="system">System</option>
          </select>
        </div>

        {/* Create post */}

        <button
          className="primary-btn"
          onClick={onCreate}
          aria-label="Create post"
        >
          <Plus size={19} />
          <span>Create Post</span>
        </button>

        {/* User profile */}

        <div className="header-profile">
          <CircleUserRound size={32} />

          <div>
            <strong>{name}</strong>
            <small>Community Member</small>
          </div>
        </div>

        {/* Logout */}

        <button
          className="icon-button logout-btn"
          onClick={logout}
          title="Sign Out"
          aria-label="Sign Out"
        >
          <LogOut size={20} />
        </button>
      </div>
    </header>
  );
}
