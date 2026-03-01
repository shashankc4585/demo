import { useState } from "react";
import { api } from "./api";

function App() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [title, setTitle] = useState("");
  const [tasks, setTasks] = useState([]);

  const register = async () => {
    await api.post("/auth/register", { email, password });
    alert("Registered");
  };

  const login = async () => {
    const res = await api.post("/auth/login", { email, password });
    localStorage.setItem("token", res.data.token);
    alert("Logged in");
  };

  const createTask = async () => {
    await api.post("/tasks", { title });
    getTasks();
  };

  const getTasks = async () => {
    const res = await api.get("/tasks");
    setTasks(res.data);
  };

  return (
    <div>
      <h2>Auth</h2>
      <input placeholder="email" onChange={e => setEmail(e.target.value)} />
      <input placeholder="password" onChange={e => setPassword(e.target.value)} />
      <button onClick={register}>Register</button>
      <button onClick={login}>Login</button>

      <h2>Tasks</h2>
      <input placeholder="task title" onChange={e => setTitle(e.target.value)} />
      <button onClick={createTask}>Create</button>
      <button onClick={getTasks}>Get Tasks</button>

      {tasks.map(t => (
        <p key={t.id}>{t.title}</p>
      ))}
    </div>
  );
}

export default App;