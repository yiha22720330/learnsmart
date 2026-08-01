import { useState } from "react";
import { createTask } from "../services/taskService";

function AddTaskForm({ onTaskCreated }) {
  const [title, setTitle] = useState("");

  const [description, setDescription] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    await createTask({
      title,
      description,
    });

    setTitle("");

    setDescription("");

    if (onTaskCreated) {
      onTaskCreated();
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow p-6 mb-8">
      <h2 className="text-2xl font-semibold mb-5">
        Add New Task
      </h2>

      <form
        onSubmit={handleSubmit}
        className="space-y-4"
      >
        <input
          type="text"
          placeholder="Task Title"
          value={title}
          onChange={(e) =>
            setTitle(e.target.value)
          }
          className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none"
        />

        <textarea
          rows="4"
          placeholder="Task Description"
          value={description}
          onChange={(e) =>
            setDescription(e.target.value)
          }
          className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none"
        />

        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition"
        >
          Add Task
        </button>
      </form>
    </div>
  );
}

export default AddTaskForm;