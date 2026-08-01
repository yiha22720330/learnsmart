
import { useState } from "react";
import { toggleTask, deleteTask } from "../services/taskService";
import EditTaskModal from "./EditTaskModal";

function TaskCard({
  task,
  onRefresh,
}) {

  // ==========================================
  // EDIT MODAL STATE
  // ==========================================

  const [open, setOpen] = useState(false);


  // ==========================================
  // TOGGLE TASK
  // ==========================================

  const handleToggle = async () => {

    try {

      await toggleTask(task._id);

      // Reload tasks after successful toggle
      onRefresh();

    } catch (error) {

      console.error(
        "Failed to toggle task:",
        error
      );

    }
  };


  // ==========================================
  // DELETE TASK
  // ==========================================

  const handleDelete = async () => {

    const confirmed = window.confirm(
      "Are you sure you want to delete this task?"
    );

    if (!confirmed) {
      return;
    }

    try {

      await deleteTask(task._id);

      // Reload tasks after deletion
      onRefresh();

    } catch (error) {

      console.error(
        "Failed to delete task:",
        error
      );

    }
  };


  // ==========================================
  // UI
  // ==========================================

  return (
    <>
      <div className="bg-white rounded-xl shadow p-5">

        <div className="flex justify-between items-start gap-4">

          {/* ==================================
              TASK INFORMATION
          ================================== */}

          <div className="flex-1">

            <h3
              className={`text-xl font-bold ${
                task.completed
                  ? "line-through text-gray-400"
                  : "text-gray-800"
              }`}
            >
              {task.title}
            </h3>


            <p className="text-gray-600 mt-2">
              {task.description}
            </p>


            {/* STATUS */}

            <span
              className={`inline-block mt-4 px-3 py-1 rounded-full text-sm ${
                task.completed
                  ? "bg-green-100 text-green-700"
                  : "bg-yellow-100 text-yellow-700"
              }`}
            >
              {task.completed
                ? "Completed"
                : "Pending"}
            </span>

          </div>


          {/* ==================================
              BUTTONS
          ================================== */}

          <div className="flex flex-wrap gap-2">

            {/* TOGGLE */}

            <button
              onClick={handleToggle}
              className={`px-4 py-2 rounded-lg text-white transition ${
                task.completed
                  ? "bg-yellow-500 hover:bg-yellow-600"
                  : "bg-green-500 hover:bg-green-600"
              }`}
            >
              {task.completed
                ? "Undo"
                : "Done"}
            </button>


            {/* EDIT */}

            <button
              onClick={() => setOpen(true)}
              className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition"
            >
              Edit
            </button>


            {/* DELETE */}

            <button
              onClick={handleDelete}
              className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition"
            >
              Delete
            </button>

          </div>

        </div>

      </div>


      {/* ======================================
          EDIT MODAL
      ====================================== */}

      <EditTaskModal
        task={task}
        open={open}
        onClose={() => setOpen(false)}
        onUpdated={onRefresh}
      />

    </>
  );
}

export default TaskCard;

