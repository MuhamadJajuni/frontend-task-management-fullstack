"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import TaskForm from "../components/TaskForm";
import TaskItem from "../components/TaskItem";
import api from "../lib/api";
import ProtectedRoute from "../ProtectedRoute";

export type Task = {
  id: number;
  title: string;
  description?: string;
  status: "OPEN" | "IN_PROGRESS" | "DONE";
  createdAt: string;
};

export default function TasksPage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const router = useRouter();

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("token");
      if (!token) return router.replace("/login");

      const res = await api.get("/tasks", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setTasks(res.data);
    } catch (err) {
      console.error("Failed to fetch tasks", err);
      setTasks([]);
    } finally {
      setLoading(false);
    }
  };

  const handleAddSuccess = () => {
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    fetchTasks();
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    router.replace("/login");
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gray-100 p-6">
        <div className="max-w-2xl mx-auto bg-white rounded-xl shadow p-6">
          {/* Header with Logout */}
          <div className="flex justify-between items-center mb-4">
            <h1 className="text-2xl font-semibold text-gray-800">Task List</h1>
            <button
              onClick={handleLogout}
              className="px-3 py-1 bg-red-600 text-white rounded-lg hover:bg-red-700 transition text-sm"
            >
              Logout
            </button>
          </div>

          {/* Task Form */}
          <TaskForm onSuccess={handleAddSuccess} />

          {/* Task List */}
          <div className="space-y-3 mt-4">
            {loading ? (
              <p className="text-center text-gray-500">Loading...</p>
            ) : tasks.length === 0 ? (
              <p className="text-center text-gray-500">No tasks yet</p>
            ) : (
              tasks.map((task) => (
                <TaskItem key={task.id} task={task} onRefresh={fetchTasks} />
              ))
            )}
          </div>
        </div>

        {/* Success Modal */}
        {showModal && (
          <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40 z-50">
            <div className="bg-white rounded-xl shadow-lg p-6 max-w-sm w-full text-center animate-fadeIn">
              <h2 className="text-xl font-semibold mb-4 text-green-600">
                Task added successfully!
              </h2>
              <p className="text-gray-700 mb-4">
                Your task has been added to the list.
              </p>
              <button
                onClick={handleCloseModal}
                className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </div>
    </ProtectedRoute>
  );
}
