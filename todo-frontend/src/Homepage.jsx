import React, { useEffect, useState } from "react";
import { getTodos, addTodo, updateTodo, deleteTodo } from "./api/crud_api.js";
import Modals from "./Modals";

const Homepage = () => {
  const [todos, setTodos] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [expandedIds, setExpandedIds] = useState([]); // Track expanded descriptions

  // Fetch todos from API
  const fetchTodos = async () => {
    try {
      const data = await getTodos();
      setTodos(data);
    } catch (error) {
      console.error("Failed to fetch todos:", error);
    }
  };

  // Add new todo from modal
  const handleAddTodo = async ({ title, description }) => {
    try {
      await addTodo(title, description);
      fetchTodos();
    } catch (error) {
      console.error("Failed to add todo:", error);
    }
  };

  // Toggle completed status
  const toggleComplete = async (todo) => {
    try {
      await updateTodo(todo.id, { completed: !todo.completed });
      fetchTodos();
    } catch (error) {
      console.error("Failed to update todo:", error);
    }
  };

  // Delete todo
  const handleDeleteTodo = async (todo) => {
    try {
      await deleteTodo(todo.id);
      fetchTodos();
    } catch (error) {
      console.error("Failed to delete todo:", error);
    }
  };

  // Toggle description expansion
  const toggleDescription = (id) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  // Utility to truncate description
  const truncateDescription = (text, length = 30) => {
    if (!text) return "";
    return text.length > length ? text.substring(0, length) + "..." : text;
  };

  return (
    <main className="min-h-screen bg-gradient from-purple-50 via-pink-50 to-blue-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-lg w-full max-w-md p-6 md:p-8">
        <h1 className="text-2xl font-semibold text-gray-700 mb-6 text-center">
          My To-Do List
        </h1>

        {/* Add Todo Button */}
        <div className="flex justify-center mb-4">
          <button
            onClick={() => setIsModalOpen(true)}
            className="px-4 py-2 bg-purple-400 text-white rounded-lg hover:bg-purple-500 transition-colors cursor-pointer"
          >
            Add New Todo
          </button>
        </div>

        {/* Todo List */}
        <ul className="space-y-3">
          {todos.map((todo) => (
            <li
              key={todo.id}
              className="flex flex-col bg-purple-50 hover:bg-purple-100 transition-colors px-4 py-2 rounded-lg shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={todo.completed}
                    onChange={() => toggleComplete(todo)}
                    className="w-4 h-4 cursor-pointer"
                  />
                  <span
                    className={`cursor-pointer ${
                      todo.completed ? "line-through text-gray-400" : "text-gray-700"
                    }`}
                    onClick={() => toggleComplete(todo)}
                  >
                    {todo.title}
                  </span>
                </div>
                <button
                  onClick={() => handleDeleteTodo(todo)}
                  className="text-red-400 hover:text-red-600 font-bold transition-colors cursor-pointer"
                >
                  ✕
                </button>
              </div>

              {/* Collapsible Description */}
              {todo.description && (
                <p
                  className="text-gray-500 text-sm mt-1 cursor-pointer"
                  onClick={() => toggleDescription(todo.id)}
                >
                  {expandedIds.includes(todo.id)
                    ? todo.description
                    : truncateDescription(todo.description)}
                  {todo.description.length > 30 && (
                    <span className="text-blue-500 ml-1">
                      {expandedIds.includes(todo.id) ? "▲" : "▼"}
                    </span>
                  )}
                </p>
              )}
            </li>
          ))}
        </ul>

        {/* Modal */}
        <Modals
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onSubmit={handleAddTodo}
        />
      </div>
    </main>
  );
};

export default Homepage;
