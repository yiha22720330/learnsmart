
import { useEffect, useState } from "react";

import Navbar from "../components/Navbar";
import AddTaskForm from "../components/AddTaskForm";
import TaskList from "../components/TaskList";
import SearchBar from "../components/SearchBar";
import FilterBar from "../components/FilterBar";
import Pagination from "../components/Pagination";

import { getTasks } from "../services/taskService";

function Dashboard() {
  // ==========================================
  // TASK STATE
  // ==========================================

  const [tasks, setTasks] = useState([]);

  const [loading, setLoading] = useState(true);

  // ==========================================
  // SEARCH STATE
  // ==========================================

  const [search, setSearch] = useState("");

  // ==========================================
  // FILTER STATE
  // ==========================================

  const [filter, setFilter] = useState("all");

  // ==========================================
  // SORT STATE
  // ==========================================

  const [sort, setSort] = useState("newest");

  // ==========================================
  // PAGINATION STATE
  // ==========================================

  const [page, setPage] = useState(1);

  const perPage = 5;

  // ==========================================
  // LOAD TASKS
  // ==========================================

  const loadTasks = async () => {
    try {
      setLoading(true);

      const data = await getTasks();

      console.log("Tasks received from backend:", data);

      // Make sure tasks is always an array
      if (Array.isArray(data)) {
        setTasks(data);
      } else {
        console.error("Expected an array of tasks but received:", data);
        setTasks([]);
      }
    } catch (error) {
      console.error("Failed to load tasks:", error);

      // Keep tasks as an empty array if request fails
      setTasks([]);
    } finally {
      setLoading(false);
    }
  };

  // ==========================================
  // LOAD TASKS WHEN DASHBOARD OPENS
  // ==========================================

  useEffect(() => {
    loadTasks();
  }, []);

  // ==========================================
  // SEARCH
  // ==========================================

  const searchedTasks = tasks.filter((task) => {
    return task.title
      ?.toLowerCase()
      .includes(search.toLowerCase());
  });

  // ==========================================
  // FILTER
  // ==========================================

  const filteredTasks = searchedTasks.filter((task) => {
    if (filter === "pending") {
      return !task.completed;
    }

    if (filter === "completed") {
      return task.completed;
    }

    return true;
  });

  // ==========================================
  // SORT
  // ==========================================

  const sortedTasks = [...filteredTasks].sort((a, b) => {
    const dateA = new Date(a.createdAt);
    const dateB = new Date(b.createdAt);

    if (sort === "newest") {
      return dateB - dateA;
    }

    return dateA - dateB;
  });

  // ==========================================
  // PAGINATION
  // ==========================================

  const totalPages = Math.ceil(
    sortedTasks.length / perPage
  );

  const startIndex = (page - 1) * perPage;

  const endIndex = startIndex + perPage;

  const visibleTasks = sortedTasks.slice(
    startIndex,
    endIndex
  );

  // ==========================================
  // RESET PAGE
  // ==========================================

  useEffect(() => {
    setPage(1);
  }, [search, filter, sort]);

  // ==========================================
  // UI
  // ==========================================

  return (
    <div className="min-h-screen bg-slate-100">

      <Navbar />

      <div className="max-w-5xl mx-auto p-6">

        {/* ADD TASK */}

        <AddTaskForm
          onTaskCreated={loadTasks}
        />

        {/* SEARCH */}

        <SearchBar
          search={search}
          setSearch={setSearch}
        />

        {/* FILTER */}

        <FilterBar
          filter={filter}
          setFilter={setFilter}
        />

        {/* SORT */}

        <div className="flex justify-end mb-6">

          <select
            value={sort}
            onChange={(e) => {
              setSort(e.target.value);
              setPage(1);
            }}
            className="border rounded-lg p-2 bg-white"
          >
            <option value="newest">
              Newest First
            </option>

            <option value="oldest">
              Oldest First
            </option>
          </select>

        </div>

        {/* TASK LIST */}

        <TaskList
          tasks={visibleTasks || []}
          loading={loading}
          onRefresh={loadTasks}
        />

        {/* PAGINATION */}

        {!loading &&
          sortedTasks.length > 0 && (
            <Pagination
              page={page}
              setPage={setPage}
              totalPages={totalPages}
            />
          )}

      </div>

    </div>
  );
}

export default Dashboard;

