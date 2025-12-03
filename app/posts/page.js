"use client";

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";

export default function PostsPage() {
  const { data: session } = useSession();

  const [posts, setPosts] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const [editingPost, setEditingPost] = useState(null);

  // Load posts
  async function fetchPosts() {
    const res = await fetch("/api/posts");
    const data = await res.json();
    setPosts(data);
  }

  useEffect(() => {
    fetchPosts();
  }, []);

  // Create post
  async function handleCreate(e) {
    e.preventDefault();

    await fetch("/api/posts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, content }),
    });

    setTitle("");
    setContent("");
    fetchPosts();
  }

  // Delete post
  async function handleDelete(id) {
    await fetch("/api/posts", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });

    fetchPosts();
  }

  // Update post
  async function handleUpdate(e) {
    e.preventDefault();

    await fetch("/api/posts", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: editingPost.id,
        title: editingPost.title,
        content: editingPost.content,
      }),
    });

    setEditingPost(null);
    fetchPosts();
  }

  if (!session) return <p>You must login first.</p>;

  return (
    <div style={{ maxWidth: 500, margin: "auto" }}>
      <h1>Posts</h1>

      {/* CREATE FORM */}
      <h2>Create Post</h2>
      <form onSubmit={handleCreate} style={{ marginBottom: "2rem" }}>
        <input
          placeholder="Title"
          style={{ width: "100%", marginBottom: "1rem" }}
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          placeholder="Content"
          style={{ width: "100%", marginBottom: "1rem" }}
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />

        <button type="submit">Create</button>
      </form>

      {/* EDIT FORM */}
      {editingPost && (
        <div style={{ marginBottom: "2rem", border: "1px solid #ccc", padding: 16 }}>
          <h2>Edit Post</h2>

          <form onSubmit={handleUpdate}>
            <input
              style={{ width: "100%", marginBottom: "1rem" }}
              value={editingPost.title}
              onChange={(e) =>
                setEditingPost({ ...editingPost, title: e.target.value })
              }
            />

            <textarea
              style={{ width: "100%", marginBottom: "1rem" }}
              value={editingPost.content}
              onChange={(e) =>
                setEditingPost({ ...editingPost, content: e.target.value })
              }
            />

            <button type="submit">Update</button>
            <button type="button" onClick={() => setEditingPost(null)} style={{ marginLeft: 8 }}>
              Cancel
            </button>
          </form>
        </div>
      )}

      {/* POSTS LIST */}
      <h2>All Posts</h2>
      {posts.map((p) => (
        <div key={p.id} style={{ borderBottom: "1px solid #ccc", padding: 10 }}>
          <h3>{p.title}</h3>
          <p>{p.content}</p>

          <p>
            By: {p.user?.name || p.user?.email || "Unknown User"}
          </p>

          {p.userId === parseInt(session.user.id) && (
            <div style={{ marginTop: 10 }}>
              <button onClick={() => setEditingPost(p)}>Edit</button>
              <button
                onClick={() => handleDelete(p.id)}
                style={{ marginLeft: 8 }}
              >
                Delete
              </button>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
