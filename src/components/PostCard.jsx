import {
  MapPin,
  CalendarDays,
  UserRound,
  Trash2,
  CheckCircle,
} from "lucide-react";
import { categories } from "../data/community";
import PostResponses from "./PostResponses";

export default function PostCard({
  post,
  onResolve,
  onDelete,
  canManage,
}) {
  const category = categories.find(
    (item) => item.name === post.category
  );

  const Icon = category?.icon || UserRound;

  return (
    <article className="post-card">
      <div className="post-top">
        <div
          className="category-tag"
          style={{ color: category?.color }}
        >
          <Icon size={16} />
          {post.category}
        </div>

        <span className={`status ${post.status.toLowerCase()}`}>
          {post.status}
        </span>
      </div>

      <h3>{post.title}</h3>
      <p className="post-description">{post.description}</p>

      <div className="post-meta">
        <span>
          <MapPin size={15} />
          {post.location}
        </span>

        <span>
          <CalendarDays size={15} />
          {new Date(post.createdAt).toLocaleDateString("en-IN")}
        </span>
      </div>

      <div className="post-footer">
        <span className="author">
          <UserRound size={17} />
          {post.author}
        </span>

        {canManage && (
          <div className="post-actions">
            {post.status === "Active" && (
              <button
                className="icon-button resolve-btn"
                onClick={() => onResolve(post.id)}
                title="Mark as resolved"
                aria-label="Mark as resolved"
              >
                <CheckCircle size={19} />
              </button>
            )}

            <button
              className="icon-button delete-btn"
              onClick={() => onDelete(post.id)}
              title="Delete post"
              aria-label="Delete post"
            >
              <Trash2 size={18} />
            </button>
          </div>
        )}
      </div>
      <PostResponses
        post={post}
        canManage={canManage}
      />
    </article>
  );
}