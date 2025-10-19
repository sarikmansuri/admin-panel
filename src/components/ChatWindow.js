import React, { useEffect, useState, useRef } from "react";
import axios from "axios";

const ChatWindow = ({ user, socket, onClose }) => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const messagesEndRef = useRef(null);

  // Scroll to bottom
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (!user) return;

    // Fetch chat history
    const fetchMessages = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/messages/${user._id}`);
        setMessages(res.data);
        scrollToBottom();
      } catch (error) {
        console.error("Error fetching messages:", error);
      }
    };

    fetchMessages();
  }, [user]);

  useEffect(() => {
    // Receive new messages
    socket.on("new_message", (msg) => {
      if (msg.senderId === user._id || msg.sender === "Admin") {
        setMessages((prev) => [
          ...prev,
          {
            sender: { username: msg.sender },
            message: msg.message,
            timestamp: msg.timestamp,
          },
        ]);
        scrollToBottom();
      }
    });

    return () => socket.off("new_message");
  }, [socket, user]);

  const handleSend = () => {
    if (!input.trim()) return;

    socket.emit(
      "send_message",
      {
        text: input,
        isAdmin: true,
        userId: user._id,
      },
      (response) => {
        if (response.success) {
          const newMsg = {
            sender: { username: "Admin" },
            message: input,
            timestamp: new Date().toISOString(),
          };
          setMessages((prev) => [...prev, newMsg]);
          setInput("");
          scrollToBottom();
        }
      }
    );
  };

  return (
    <div style={styles.chatWindow}>
      <div style={styles.header}>
        <span style={styles.headerTitle}>Chat with {user.username}</span>
        <button style={styles.closeButton} onClick={onClose}>
          &times;
        </button>
      </div>
      <div style={styles.messages}>
        {messages.map((msg, i) => {
          const isAdmin = msg.sender.username === "Admin";
          return (
            <div
              key={i}
              style={{
                ...styles.messageContainer,
                justifyContent: isAdmin ? "flex-end" : "flex-start",
              }}
            >
              <div style={isAdmin ? styles.adminMsg : styles.userMsg}>
                <strong style={styles.senderName}>{msg.sender.username}</strong>
                <p style={styles.messageText}>{msg.message}</p>
                <span style={styles.timestamp}>
                  {new Date(msg.timestamp).toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </span>
              </div>
            </div>
          );
        })}
        <div ref={messagesEndRef} />
      </div>
      <div style={styles.inputArea}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type a message"
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
          style={styles.input}
        />
        <button style={styles.sendButton} onClick={handleSend}>
          Send
        </button>
      </div>
    </div>
  );
};

const styles = {
  chatWindow: {
    position: "fixed",
    bottom: "20px",
    right: "20px",
    width: "320px",
    height: "460px",
    borderRadius: "12px",
    boxShadow: "0 8px 24px rgba(0,0,0,0.15)",
    display: "flex",
    flexDirection: "column",
    backgroundColor: "#ffffff",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    overflow: "hidden",
    userSelect: "none",
  },
  header: {
    padding: "12px 16px",
    backgroundColor: "#0078d4",
    color: "#fff",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    fontWeight: "600",
    fontSize: "1.1rem",
    boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
  },
  headerTitle: {
    userSelect: "text",
  },
  closeButton: {
    background: "transparent",
    border: "none",
    fontSize: "1.4rem",
    color: "#fff",
    cursor: "pointer",
    lineHeight: 1,
    padding: 0,
  },
  messages: {
    flex: 1,
    overflowY: "auto",
    padding: "14px 16px",
    backgroundColor: "#f9f9f9",
    display: "flex",
    flexDirection: "column",
  },
  messageContainer: {
    display: "flex",
    marginBottom: "10px",
  },
  inputArea: {
    display: "flex",
    padding: "10px 14px",
    borderTop: "1px solid #ddd",
    backgroundColor: "#fff",
  },
  input: {
    flex: 1,
    padding: "10px 14px",
    borderRadius: "20px",
    border: "1px solid #ccc",
    fontSize: "1rem",
    outline: "none",
    transition: "border-color 0.2s",
  },
  sendButton: {
    marginLeft: "10px",
    padding: "10px 18px",
    backgroundColor: "#0078d4",
    border: "none",
    borderRadius: "20px",
    color: "#fff",
    fontWeight: "600",
    cursor: "pointer",
    transition: "background-color 0.3s",
  },
  adminMsg: {
    backgroundColor: "#0078d4",
    color: "#fff",
    padding: "10px 16px",
    borderRadius: "20px 20px 0 20px",
    maxWidth: "75%",
    boxShadow: "0 2px 8px rgba(0, 120, 212, 0.3)",
    wordBreak: "break-word",
  },
  userMsg: {
    backgroundColor: "#e0e0e0",
    color: "#333",
    padding: "10px 16px",
    borderRadius: "20px 20px 20px 0",
    maxWidth: "75%",
    boxShadow: "0 2px 8px rgba(0, 0, 0, 0.1)",
    wordBreak: "break-word",
  },
  senderName: {
    display: "block",
    fontSize: "0.85rem",
    marginBottom: "4px",
    opacity: 0.75,
  },
  messageText: {
    margin: 0,
    fontSize: "1rem",
    lineHeight: "1.4",
  },
  timestamp: {
    display: "block",
    fontSize: "0.7rem",
    marginTop: "4px",
    opacity: 0.5,
    textAlign: "right",
  },
};

export default ChatWindow;
