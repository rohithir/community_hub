
import { useEffect, useRef, useState } from "react";
import { Inbox } from "lucide-react";

import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import PostCard from "./components/PostCard";
import CreatePost from "./components/CreatePost";

import Dashboard from "./pages/Dashboard";
import Auth from "./pages/Auth";

import { categories } from "./data/community";
import { supabase } from "./lib/supabase";

import Profile from "./pages/Profile";

import "./App.css";

// Convert database fields to frontend fields
const formatPost = (post) => ({
  ...post,
  createdAt: post.created_at,
});

// Authentication wrapper
export default function App() {
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(
      (_event, currentSession) => {
        setSession(currentSession);
        setLoading(false);
      }
    );

    return () => subscription.unsubscribe();
  }, []);

  if (loading) {
    return (
      <div className="loading-screen">
        Loading CommunityHub...
      </div>
    );
  }

  if (!session) {
    return <Auth />;
  }

  return (
    <CommunityApp
      key={session.user.id}
      user={session.user}
    />
  );
}

// Main community application
function CommunityApp({ user }) {
  const [page, setPage] = useState("Dashboard");
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const [menuOpen, setMenuOpen] = useState(false);
  const [showCreate, setShowCreate] = useState(false);

  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const publishing = useRef(false);

  // Fetch all community posts
  useEffect(() => {
    let active = true;

    const fetchPosts = async () => {
      try {
        const { data, error } = await supabase
          .from("posts")
          .select("*")
          .order("created_at", { ascending: false });

        if (error) throw error;

        if (active) {
          setPosts(data.map(formatPost));
          setLoadError("");
        }
      } catch (error) {
        if (active) {
          setLoadError(error.message);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    fetchPosts();

    return () => {
      active = false;
    };
  }, []);

  // Navigation
  const navigate = (name) => {
    setPage(name);
    setSearch("");
    setStatus("All");
  };

  // CREATE: Insert a post
  const addPost = async (form) => {
    if (publishing.current) return;

    publishing.current = true;

    const author =
      user.user_metadata?.full_name?.trim()
        || "Community Member";

    try {
      const { data, error } = await supabase
        .from("posts")
        .insert({
          user_id: user.id,
          category: form.category,
          title: form.title,
          description: form.description,
          location: form.location,
          author: author.slice(0, 80),
          status: "Active",
        })
        .select()
        .single();

      if (error) throw error;

      setPosts((previous) => [
        formatPost(data),
        ...previous,
      ]);

      setShowCreate(false);
      navigate(form.category);
    } catch (error) {
      alert("Unable to publish post: " + error.message);
    } finally {
      publishing.current = false;
    }
  };

  // UPDATE: Mark own post as resolved
  const resolvePost = async (id) => {
    const { data, error } = await supabase
      .from("posts")
      .update({ status: "Resolved" })
      .eq("id", id)
      .eq("user_id", user.id)
      .select()
      .single();

    if (error) {
      alert(error.message);
      return;
    }

    setPosts((previous) =>
      previous.map((post) =>
        post.id === id ? formatPost(data) : post
      )
    );
  };

  // DELETE: Remove own post
  const deletePost = async (id) => {
    if (!window.confirm("Do you want to delete this post?")) {
      return;
    }

    const { data, error } = await supabase
      .from("posts")
      .delete()
      .eq("id", id)
      .eq("user_id", user.id)
      .select("id")
      .single();

    if (error) {
      alert(error.message);
      return;
    }

    setPosts((previous) =>
      previous.filter((post) => post.id !== data.id)
    );
  };

  // Search and filtering
  const filteredPosts = posts.filter((post) => {
    const matchesPage =
      page === "Dashboard" ||
      (page === "My Posts"
        ? post.user_id === user.id
        : post.category === page);

    const matchesSearch = [
      post.title,
      post.description,
      post.category,
      post.location,
    ]
      .join(" ")
      .toLowerCase()
      .includes(search.trim().toLowerCase());

    const matchesStatus =
      status === "All" || post.status === status;

    return matchesPage && matchesSearch && matchesStatus;
  });

  return (
    <div className="app-layout">
      {menuOpen && (
        <div
          className="mobile-overlay"
          onClick={() => setMenuOpen(false)}
        />
      )}

      <Sidebar
        page={page}
        setPage={navigate}
        open={menuOpen}
        setOpen={setMenuOpen}
      />

      <div className="main-layout">
        <Header
          search={search}
          setSearch={setSearch}
          onCreate={() => setShowCreate(true)}
          setOpen={setMenuOpen}
          user={user}
        />

        <main className="main-content">
  {page === "My Profile" ? (
    <Profile user={user} posts={posts} />
  ) : (
    <>
          {page === "Dashboard" ? (
            <Dashboard
              posts={posts}
              setPage={navigate}
              onCreate={() => setShowCreate(true)}
            />
          ) : (
            <div className="page-heading">
              <h1>{page}</h1>
              <p>Explore and manage community contributions.</p>
            </div>
          )}

          <div className="feed-heading">
            <div>
              <h2>
                {page === "Dashboard"
                  ? "Community Activity"
                  : "Community Posts"}
              </h2>

              <p>{filteredPosts.length} posts found</p>
            </div>

            <select
              className="filter-select"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              aria-label="Filter by status"
            >
              <option value="All">All Posts</option>
              <option value="Active">Active</option>
              <option value="Resolved">Resolved</option>
            </select>
          </div>

          {loading ? (
            <div className="empty-state">
              <h3>Loading community posts...</h3>
            </div>
          ) : loadError ? (
            <div className="empty-state">
              <h3>Unable to load posts</h3>
              <p>{loadError}</p>
              <button
                className="primary-btn"
                onClick={() => window.location.reload()}
              >
                Retry
              </button>
            </div>
          ) : filteredPosts.length > 0 ? (
            <div className="posts-grid">
              {filteredPosts.map((post) => (
                <PostCard
                  key={post.id}
                  post={post}
                  onResolve={resolvePost}
                  onDelete={deletePost}
                  canManage={post.user_id === user.id}
                />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <Inbox size={48} />
              <h3>No posts found</h3>

              <p>Create a new post or change your filters.</p>

              <button
                className="primary-btn"
                onClick={() => setShowCreate(true)}
              >
                Create Post
              </button>
            </div>
          )}
              </>
  )}

  <footer className="footer"></footer>

          <footer className="footer">
  <p>
    CommunityHub © {new Date().getFullYear()}
    {" · Connect. Help. Empower."}
  </p>

  <p className="footer-disclaimer">
    CommunityHub is a student-developed community
    assistance platform. It is not an emergency
    service. Verify information before taking action.
  </p>
</footer>
        </main>
      </div>

      {showCreate && (
        <CreatePost
          defaultCategory={
            categories.some((item) => item.name === page)
              ? page
              : "Request Help"
          }
          onClose={() => setShowCreate(false)}
          onSubmit={addPost}
        />
      )}
    </div>
  );
}
