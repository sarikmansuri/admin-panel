import { useEffect, useState } from "react";
import "./App.css";
import Dashboard from "./components/Dashboard";
import Login from "./components/Login";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const isLoggedIn = localStorage.getItem("isLoggedIn");

    if (isLoggedIn) {
      setIsLoggedIn(true);
    }
  }, []);

  // When login is successful
  const handleLogin = () => {
    setIsLoggedIn(true);
  };

  // When logout button is clicked
  const handleLogout = () => {
    setIsLoggedIn(false);
  };

  return (
    <div className="App">{isLoggedIn ? <Dashboard onLogout={handleLogout} /> : <Login onLogin={handleLogin} />}</div>
  );
}

export default App;
