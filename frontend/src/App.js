import React, { useState } from "react";
import JobList from "./components/JobList";
import JobForm from "./components/JobForm";
import Login from "./components/Login";
import Register from "./components/Register";
import "./index.css";

function App() {
  const [user, setUser] = useState(null);

  const handleLogin = (data) => {
    if (data.id) setUser(data);
    else alert(data.error);
  };

  const handleRegister = (data) => {
    if (data.id) setUser(data);
    else alert(data.error);
  };

  if (!user) {
    return (
      <div className="container">
        <Register onRegister={handleRegister} />
        <hr />
        <Login onLogin={handleLogin} />
      </div>
    );
  }

  return (
    <div className="container">
      <h1>Welcome, {user.username} ({user.role})</h1>
      {user.role === "employer" && <JobForm reload={() => window.location.reload()} />}
      <JobList jobs={[]} />
    </div>
  );
}

export default App;
