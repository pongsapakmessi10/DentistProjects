import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import AdminDashboard from "./pages/Home";
import Medical from "./pages/Medical";

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<AdminDashboard />} />        {/* Home page */}
        <Route path="/medical" element={<Medical />} /> 
      </Routes>
    </Router>
  );
};

export default App;
