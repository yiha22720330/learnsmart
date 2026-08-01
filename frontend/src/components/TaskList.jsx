
import TaskCard from "./TaskCard";

function TaskList({
  tasks,
  loading,
  onRefresh,
}) {

  // ==========================================
  // LOADING
  // ==========================================

  if (loading) {
    return (
      <p className="text-center text-gray-600">
        Loading tasks...
      </p>
    );
  }


  // ==========================================
  // NO TASKS
  // ==========================================

  if (!tasks || tasks.length === 0) {
    return (
      <div className="bg-white rounded-xl p-8 text-center shadow">

        <div className="text-5xl mb-4">
          📋
        </div>

        <h2 className="text-2xl font-semibold">
          No Tasks Found
        </h2>

        <p className="text-gray-500 mt-2">
          Try creating a task or changing your search/filter.
        </p>

      </div>
    );
  }


  // ==========================================
  // DISPLAY TASKS
  // ==========================================

  return (
    <div className="space-y-4">

      {tasks.map((task) => (
        <TaskCard
          key={task._id}
          task={task}
          onRefresh={onRefresh}
        />
      ))}

    </div>
  );
}

export default TaskList;

