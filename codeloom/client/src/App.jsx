import { Routes, Route, Navigate, useLocation } from "react-router-dom";

import Login from "./pages/Login";
import Home from "./components/Home";
import Python from "./pages/Python";
import SQL from "./pages/SQL";
import Profile from "./pages/Profile";
import MyNotes from "./pages/MyNotes";
import CreateNote from "./pages/CreateNote";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

function App() {
  const location = useLocation();
  const isLoggedIn = !!localStorage.getItem("token");

  return (
    <>
      {/* Show Navbar only after login */}
      {isLoggedIn && location.pathname !== "/" && <Navbar />}

      <Routes>
        <Route path="/" element={<Login />} />

        <Route
          path="/home"
          element={isLoggedIn ? <Home /> : <Navigate to="/" />}
        />

        <Route
          path="/python"
          element={isLoggedIn ? <Python /> : <Navigate to="/" />}
        />

        <Route
          path="/sql"
          element={isLoggedIn ? <SQL /> : <Navigate to="/" />}
        />

        <Route
          path="/profile"
          element={isLoggedIn ? <Profile /> : <Navigate to="/" />}
        />

        <Route
          path="/notes"
          element={isLoggedIn ? <MyNotes /> : <Navigate to="/" />}
        />

        <Route
          path="/create"
          element={isLoggedIn ? <CreateNote /> : <Navigate to="/" />}
        />
      </Routes>

      {isLoggedIn && location.pathname !== "/" && <Footer />}
    </>
  );
}

export default App;