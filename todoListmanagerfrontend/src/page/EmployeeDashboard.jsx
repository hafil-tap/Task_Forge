import { useState, useEffect } from "react";
import api from "../api/axios";

function EmployeeDashboard() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);


  // TODO 1: useEffect (runs once on mount) that:
  //   - calls GET /usertask
  //   - stores the result in `tasks` state
  //   - sets loading to false when done (success or failure)


  useEffect(() => {
    const fetchData = async () => {
      try {
        const t = await api.get("/usertask");
        setTasks(t.data);
      } catch {
        setError("Failed to load tasks");

      } finally {
        setLoading(false)
      }
    }
    fetchData();

  }, [])


  useEffect(() => {
    console.log(tasks);
  }, [tasks]);

  const handleStatusChange = async (taskId, newStatus) => {
    // TODO: call api.put(`/${taskId}/status`, { status: newStatus })
    // TODO: on success, update local `tasks` state using the pattern above
    // TODO: consider what happens if the request fails — should you show something?
    try {

      const ubdateStatus = await api.put(`/${taskId}/status`, { status: newStatus });
      setTasks((prevTasks) =>
        prevTasks.map((task) =>
          task._id === taskId ? { ...task, status: newStatus } : task
        )
      );

    } catch (error) {
      return alert(`error : ${error}`)
    }




  };



  if (loading) return <p>Loading tasks...</p>;


  return (
    <div>
      <h2>My Tasks</h2>
      <ul>
        {tasks.map((t) => (
          <li key={t._id} ><h1>{t.title}</h1><p>{t.description}</p>
            <h3>{t.status}</h3>
            <select
              value={t.status}
              onChange={(e) => handleStatusChange(t._id, e.target.value)}
            >
              <option value="pending">Pending</option>
              <option value="in-progress">In Progress</option>
              <option value="done">Done</option>
            </select>
          </li>


        ))}
      </ul>



    </div>
  );
}

export default EmployeeDashboard;