import { useEffect, useState } from "react";
import axios from "axios";

const Users = ({ onChatClick }) => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await axios.get("http://localhost:5000/users");
        setUsers(res.data);
      } catch (error) {
        console.error("Error fetching users", error);
      }
    };

    fetchUsers();
  }, []);

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Users</h2>

      {users.length === 0 ? (
        <p style={styles.noUsers}>No users found.</p>
      ) : (
        <div style={styles.list}>
          {users.map((user) => (
            <div key={user._id} style={styles.card}>
              <span style={styles.username}>{user.username}</span>
              <button style={styles.fab} title={`Chat with ${user.username}`} onClick={() => onChatClick(user)}>
                💬
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const styles = {
  container: {
    maxWidth: "600px",
    margin: "20px auto",
    padding: "0 10px",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  },
  title: {
    textAlign: "center",
    color: "#333",
    marginBottom: "20px",
  },
  noUsers: {
    textAlign: "center",
    color: "#666",
    fontSize: "16px",
  },
  list: {
    display: "flex",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "15px",
    flexDirection: "column",
  },
  card: {
    position: "relative",
    background: "#fff",
    borderRadius: "12px",
    padding: "15px 20px",
    boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
  },
  username: {
    fontSize: "18px",
    fontWeight: "600",
    color: "#222",
  },
  fab: {
    border: "none",
    backgroundColor: "#007bff",
    color: "#fff",
    borderRadius: "50%",
    width: "38px",
    height: "38px",
    fontSize: "20px",
    cursor: "pointer",
    boxShadow: "0 2px 5px rgba(0, 123, 255, 0.4)",
    transition: "background-color 0.3s ease",
  },
};

export default Users;
