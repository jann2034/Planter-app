import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css'
import Profile from "./pages/Profile.jsx";
import Homepage from "./pages/Homepage.jsx";
import Settings from "./pages/Settings.jsx";
import Chat from "./pages/Chat.jsx";
import Login from "./pages/Login.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import Register from "./pages/Register.jsx";
import CreatePlantForm from "./components/createPlantForm.jsx";
import UserPage from "./pages/UserPage.jsx";

function App() {

  return (
    <Router>
        <Routes>

             {/*Protected routes */}
            <Route path="/" element={<ProtectedRoute><Homepage /></ProtectedRoute>} />
            <Route path="/settings" element={<ProtectedRoute><Settings /></ProtectedRoute>} />
            <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
            <Route path="/chat" element={<ProtectedRoute><Chat /></ProtectedRoute>} />
            <Route path="/createPlantForm" element={<ProtectedRoute><CreatePlantForm /></ProtectedRoute>} />
            <Route path="/user/:id" element={<ProtectedRoute><UserPage /></ProtectedRoute>} />

            {/* Other routes */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* Fallback route */}
        </Routes>
    </Router>
  )
}

export default App
