import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Salon from "./pages/Salon";
import Form from "./pages/Form";
import Photographer from "./pages/photographer";
import HomeChefPage from './pages/HomeChefPage'; // ✅ Import photographer page

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/form" element={<Form />} />
        <Route path="/photographer" element={<Photographer />} /> {/* ✅ Route added */}
        <Route path="/salon" element={<Salon />} /> {/* ✅ Route added */}
        <Route path="/home-chef" element={<HomeChefPage />} />
      </Routes>
    </Router>
  );
};

export default App;
