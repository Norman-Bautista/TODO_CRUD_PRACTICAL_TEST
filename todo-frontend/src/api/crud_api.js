
import api from "./axios_instance.js"; // Axios instance

// Fetch all todos
export const getTodos = async () => {
  try {
    const response = await api.get("/todos");
    return response.data;
  } catch (error) {
    console.error("Error fetching todos:", error);
    throw error;
  }
};

// Add a new todo
export const addTodo = async (title, description = "") => {
  try {
    const response = await api.post("/todos", { title, description });
    return response.data;
  } catch (error) {
    console.error("Error adding todo:", error);
    throw error;
  }
};

// Update a todo 
export const updateTodo = async (todoId, data) => {
  try {
    const response = await api.put(`/todos/${todoId}`, data);
    return response.data;
  } catch (error) {
    console.error("Error updating todo:", error);
    throw error;
  }
};

// Delete a todo
export const deleteTodo = async (todoId) => {
  try {
    await api.delete(`/todos/${todoId}`);
  } catch (error) {
    console.error("Error deleting todo:", error);
    throw error;
  }
};
