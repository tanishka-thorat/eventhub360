import React, { useState } from "react";
import "./App.css";

import Login from "./pages/LOGIN";
import Signup from "./pages/Signup";

function App() {
  const [showLogin, setShowLogin] = useState(true);

  return (
    <div className="container">
      {showLogin ? (
        <Login switchToSignup={() => setShowLogin(false)} />
      ) : (
        <Signup switchToLogin={() => setShowLogin(true)} />
      )}
    </div>
  );
}

export default App;