import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/home";
import About from "./pages/about";
import Contact from "./pages/contact";
import Recipes from "./pages/recipes";
import Blog from "./pages/blog";
import Gallery from "./pages/gallery";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import ManageRecipes from "./pages/ManageRecipes";
import ManageGallery from "./pages/ManageGallery";
import Profile from "./pages/Profile";

import PrivateRoute from "./components/PrivateRoute";

function App() {
  return (
    <Router>
      <Routes>

        {/* Public Pages */}
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/recipes" element={<Recipes />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/gallery" element={<Gallery />} />

        {/* Auth */}
        <Route path="/login" element={<Login />} />

        {/* Admin Protected Routes */}
        <Route path="/dashboard" element={
          <PrivateRoute>
            <Dashboard />
          </PrivateRoute>
        } />

        <Route path="/dashboard/recipes" element={
          <PrivateRoute>
            <ManageRecipes />
          </PrivateRoute>
        } />

        <Route path="/dashboard/gallery" element={
          <PrivateRoute>
            <ManageGallery />
          </PrivateRoute>
        } />

        <Route path="/dashboard/profile" element={
          <PrivateRoute>
            <Profile />
          </PrivateRoute>
        } />

      </Routes>
    </Router>
  );
}

export default App;
