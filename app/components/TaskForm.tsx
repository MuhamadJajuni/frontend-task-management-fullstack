"use client";

import { useState } from "react";
import api from "../lib/api";

export default function TaskForm({ onSuccess }: { onSuccess: () => void }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState<"OPEN" | "IN_PROGRESS" | "DONE">("OPEN");
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState("");

  const submit = async () => {
    if (!title.trim()) return alert("Title is required");

    const token = localStorage.getItem("token");
    if (!token) return alert("Not authorized");

    setLoading(true);
    try {
      await api.post(
        "/tasks",
        { title, description, status },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setTitle("");
      setDescription("");
      setStatus("OPEN");
      onSuccess();

      // show toast
      setToast("Task added successfully!");
      setTimeout(() => setToast(""), 3000);
    } catch (err) {
      console.error(err);
      setToast("Failed to add task!");
      setTimeout(() => setToast(""), 3000);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mb-4 relative">
      {/* Toast */}
      {toast && (
        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 bg-green-500 text-white px-4 py-2 rounded shadow">
          {toast}
        </div>
      )}

      <div className="flex space-x-2 mb-2">
        <input
          type="text"
          placeholder="Task title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="flex-1 px-3 py-2 border rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
        />
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value as any)}
          className="px-3 py-2 border rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
        >
          <option value="OPEN">OPEN</option>
          <option value="IN_PROGRESS">IN_PROGRESS</option>
          <option value="DONE">DONE</option>
        </select>
      </div>
      <input
        type="text"
        placeholder="Description (optional)"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        className="w-full mb-2 px-3 py-2 border rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
      />
      <button
        onClick={submit}
        disabled={loading}
        className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-60"
      >
        {loading ? "Adding..." : "Add Task"}
      </button>
    </div>
  );
}
