import { useState } from "react";
import api from "../lib/api";
import { Task } from "../types/task";

export default function TaskItem({
  task,
  onRefresh,
}: {
  task: Task;
  onRefresh: () => void;
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(task.title);
  const [description, setDescription] = useState(task.description || "");
  const [status, setStatus] = useState<Task["status"]>(task.status);
  const [loading, setLoading] = useState(false);

  const token = localStorage.getItem("token");

  // Update task
  const saveEdit = async () => {
    if (!title.trim()) return alert("Title is required");
    setLoading(true);
    try {
      await api.put(
        `/tasks/${task.id}`,
        { title, description, status },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setIsEditing(false);
      onRefresh();
    } finally {
      setLoading(false);
    }
  };

  // Delete task
  const remove = async () => {
    if (!token) return;
    if (confirm("Are you sure you want to delete this task?")) {
      await api.delete(`/tasks/${task.id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      onRefresh();
    }
  };

  // Mark as DONE
  const markDone = async () => {
    if (!token) return;
    await api.put(
      `/tasks/${task.id}`,
      { status: "DONE" },
      { headers: { Authorization: `Bearer ${token}` } }
    );
    onRefresh();
  };

  return (
    <div className="p-3 border rounded-md shadow-sm hover:shadow-md transition">
      {!isEditing ? (
        <div className="flex justify-between items-start">
          <div>
            <h3 className="font-semibold text-gray-800">{task.title}</h3>
            <p className="text-sm text-gray-500">
              {task.description || "No description"}
            </p>
            <span
              className={`inline-block mt-1 text-xs font-medium px-2 py-1 rounded ${
                task.status === "OPEN"
                  ? "bg-green-100 text-green-800"
                  : task.status === "IN_PROGRESS"
                  ? "bg-yellow-100 text-yellow-800"
                  : "bg-blue-100 text-blue-800"
              }`}
            >
              {task.status.replace("_", " ")}
            </span>
          </div>
          <div className="flex space-x-2">
            {task.status !== "DONE" && (
              <button
                onClick={markDone}
                className="px-2 py-1 bg-blue-600 text-white text-sm rounded hover:bg-blue-700"
              >
                Done
              </button>
            )}
            <button
              onClick={() => setIsEditing(true)}
              className="px-2 py-1 bg-yellow-500 text-white text-sm rounded hover:bg-yellow-600"
            >
              Edit
            </button>
            <button
              onClick={remove}
              className="px-2 py-1 bg-red-600 text-white text-sm rounded hover:bg-red-700"
            >
              Delete
            </button>
          </div>
        </div>
      ) : (
        // Edit form
        <div className="flex flex-col space-y-2">
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="px-3 py-2 border rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
          <input
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="px-3 py-2 border rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value as Task["status"])}
            className="px-3 py-2 border rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
          >
            <option value="OPEN">OPEN</option>
            <option value="IN_PROGRESS">IN_PROGRESS</option>
            <option value="DONE">DONE</option>
          </select>
          <div className="flex space-x-2">
            <button
              onClick={saveEdit}
              disabled={loading}
              className="px-3 py-1 bg-green-600 text-white rounded hover:bg-green-700 disabled:opacity-60"
            >
              {loading ? "Saving..." : "Save"}
            </button>
            <button
              onClick={() => setIsEditing(false)}
              className="px-3 py-1 bg-gray-300 text-gray-700 rounded hover:bg-gray-400"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
