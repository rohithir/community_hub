
import { useState } from "react";
import {
  MessageCircle,
  Send,
  RefreshCw,
  UserRound,
} from "lucide-react";

import { supabase } from "../lib/supabase";

const actionLabels = {
  "Request Help": "I Can Help",
  "Offer Help": "Request Assistance",
  "Food Donation": "Request Food",
  "Blood Donation": "Respond",
  "Item Donation": "Interested",
  "Lost & Found": "Provide Information",
  "Civic Issues": "Provide Update",
  "Volunteering": "Join Activity",
};

export default function PostResponses({ post, canManage }) {
  const [open, setOpen] = useState(false);
  const [responses, setResponses] = useState([]);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const loadResponses = async () => {
    setLoading(true);
    setError("");

    try {
      const { data, error } = await supabase
        .from("post_responses")
        .select("*")
        .eq("post_id", post.id)
        .order("created_at", { ascending: false });

      if (error) throw error;

      setResponses(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const toggleResponses = () => {
    if (!open) {
      loadResponses();
    }

    setOpen(!open);
  };

  const sendResponse = async (e) => {
    e.preventDefault();

    if (!message.trim() || sending) return;

    setSending(true);
    setError("");
    setSuccess("");

    try {
      const { data, error } = await supabase
        .from("post_responses")
        .insert({
          post_id: post.id,
          message: message.trim(),
        })
        .select()
        .single();

      if (error) throw error;

      setResponses((previous) => [
        data,
        ...previous,
      ]);

      setMessage("");
      setSuccess("Response sent successfully!");
    } catch (err) {
      setError(err.message);
    } finally {
      setSending(false);
    }
  };

  const buttonLabel =
    canManage || post.status === "Resolved"
      ? "View Responses"
      : actionLabels[post.category] || "Respond";

  return (
    <div className="response-section">
      <button
        className="response-btn"
        onClick={toggleResponses}
        aria-expanded={open}
      >
        <MessageCircle size={17} />

        {open ? "Hide Responses" : buttonLabel}
      </button>

      {open && (
        <div className="response-panel">
          <div className="response-heading">
            <h4>
              {canManage
                ? "Received Responses"
                : "Your Responses"}
            </h4>

            <button
              className="icon-button"
              onClick={loadResponses}
              disabled={loading || sending}
              title="Refresh responses"
              aria-label="Refresh responses"
            >
              <RefreshCw size={16} />
            </button>
          </div>

          <p className="response-privacy">
            Responses are private between you and
            the post owner or responder.
          </p>

          {error && (
            <div className="auth-error">{error}</div>
          )}

          {success && (
            <div className="auth-success">{success}</div>
          )}

          {!canManage && post.status === "Active" && (
            <form onSubmit={sendResponse}>
              <textarea
                value={message}
                onChange={(e) =>
                  setMessage(e.target.value)
                }
                placeholder="Write your response..."
                rows={3}
                maxLength={1000}
                aria-label="Your response"
                required
              />

              <button
                type="submit"
                className="primary-btn"
                disabled={sending || loading || !message.trim()}
              >
                <Send size={15} />
                {sending ? "Sending..." : "Send Response"}
              </button>
            </form>
          )}

          {loading ? (
            <p className="response-empty">
              Loading responses...
            </p>
          ) : responses.length === 0 ? (
            <p className="response-empty">
              No responses yet.
            </p>
          ) : (
            <div className="response-list">
              {responses.map((response) => (
                <div
                  className="response-item"
                  key={response.id}
                >
                  <div className="response-author">
                    <UserRound size={17} />

                    <strong>
                      {canManage
                        ? response.sender_name
                        : "You"}
                    </strong>
                  </div>

                  <p>{response.message}</p>

                  <small>
                    {new Date(
                      response.created_at
                    ).toLocaleString("en-IN")}
                  </small>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
