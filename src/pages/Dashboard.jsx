import { useContext } from "react";
import { UserContext } from "../context/UserContext";
import { useNavigate } from "react-router-dom";
import "./Dash.css";

export const Dashboard = () => {
  const { username, setUsername } = useContext(UserContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    setUsername("");
    navigate("/");
  };

  return (
    <div className="dashCard">
      <h2>Dashboard</h2>
      <h3>Welcome, {username} 👋</h3>

      <button onClick={handleLogout}>Logout</button>
    </div>
  );
};
