import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Profile from "./pages/Profile";
import VerifyLicense from "./VerifyLicense";
import Navbar from "./components/Navbar";
import PrivateRoute from "./components/PrivateRoute";
import"./App.css"

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route 
          path="/profile" 
          element={
            <PrivateRoute>
              <Profile />

            </PrivateRoute>
          } 
        />
        <Route path="/verify-license" element={<VerifyLicense />} />
      </Routes>
    </Router>
  );
}

export default App;
 