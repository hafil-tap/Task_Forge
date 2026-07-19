import { useEffect, useState } from "react"
import api from "../api/axios";


export default function ManagerDashboard() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);


  const [form, setForm] = useState({ title: "", description: "", employeeEmail: "" });


  useEffect(() => {
    const fetchData = async () => {
      try {
        const task = await api.get("/usertask");
        setTasks(task.data)
      } catch (error) {
        setError(true);

      } finally {
        setLoading(false);
      }

    }
    fetchData()
  }, [])



  const handleSubmit = async (e) => {
    e.preventDefault()
    try {

      const newTask = await api.post("/tasks",form);
      setTasks((prev) => [...prev, newTask.data]);
      setForm({ title: "", description: "", employeeEmail: "" });


    } catch (error) {
      alert(`Error: ${error.message}`);
    }


  }

  const handleChange = (e) => {
  setForm({ ...form, [e.target.name]: e.target.value });
};


  if (loading) {
    return (<p>Loding...</p>)
  }
  return (
    <>
      <div>

        <h1>Tasks I've Assigned</h1>
        <ul>

          {
            tasks.map((t) => (
              <li key={t._id} >  <h3>{t.title}</h3>
                <p>{t.description}</p>
                <h4>{t.status}</h4>
                <p>Assigned to: {t.user.name} ({t.user.email})</p>

              </li>

            ))
          }
        </ul>
      </div>

      <div>
        <form onSubmit={handleSubmit}>
          <input name="title" value={form.title} onChange={handleChange} placeholder="Task title" />
          <input name="description" value={form.description} onChange={handleChange} placeholder="Description" />
          <input name="employeeEmail" value={form.employeeEmail} onChange={handleChange} placeholder="Enter Employee Email" />
          <button type="submit">Create Task</button>

        </form>
      </div>
    </>
  )
}
