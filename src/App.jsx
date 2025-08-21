import { Route, Routes } from "react-router-dom";
import Landing from "./Pages/LandingPage";
import ChatPage from "./Pages/ChatPage";
import { userProfile } from "./Constants";
import { useState } from "react";

function App() {
  const [selectedPersona, setSelectedPersona] = useState();
  function handlePersona(persona) {
    if (persona === "hitesh") {
      setSelectedPersona(userProfile[0]);
    } else {
      setSelectedPersona(userProfile[1]);
    }
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-teal-100 via-white to-slate-50">
      <Routes>
        <Route path="/" element={<Landing handlePersona={handlePersona} />} />
        <Route path="/chat" element={<ChatPage persona={selectedPersona} />} />
        {/* Add 404 route */}
        <Route
          path="*"
          element={<div className="p-4">404 - Page Not Found</div>}
        />
      </Routes>
    </div>
  );
}

export default App;
