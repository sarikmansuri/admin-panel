import { useEffect, useState } from "react";
import "./Dashboard.css";
import { io } from "socket.io-client";
import Users from "./Users";
import ChatWindow from "./ChatWindow";

const socket = io("http://localhost:5000"); // Use your server URL here

const Dashboard = ({ onLogout }) => {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [messages, setMessages] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);

  useEffect(() => {
    // Listen for incoming messages
    socket.on("receive_message", (msg) => {
      setMessages((prevMessages) => [...prevMessages, { text: msg }]);
    });

    return () => {
      socket.off("receive_message");
    };
  }, []);

  const renderContent = () => {
    switch (activeTab) {
      case "dashboard":
        return (
          <div className="content-box">
            <h2>📊 Admin Dashboard</h2>
            <p>Welcome to the admin panel. Here you can manage everything.</p>
          </div>
        );
      case "users":
        return (
          <>
            <Users onChatClick={setSelectedUser} />
            {selectedUser && <ChatWindow user={selectedUser} socket={socket} onClose={() => setSelectedUser(null)} />}
          </>
        );
      default:
        return null;
    }
  };

  return (
    <div className="dashboard-layout">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-header">
          <h2>Admin Panel</h2>
        </div>
        <nav className="sidebar-nav">
          <ul>
            <li className={activeTab === "dashboard" ? "active" : ""} onClick={() => setActiveTab("dashboard")}>
              Dashboard
            </li>
            <li className={activeTab === "users" ? "active" : ""} onClick={() => setActiveTab("users")}>
              Users
            </li>
          </ul>
        </nav>

        <button onClick={onLogout} className="logout-btn">
          Logout
        </button>
      </aside>

      {/* Main Content */}
      <main className="main-content">{renderContent()}</main>
    </div>
  );
};

export default Dashboard;
