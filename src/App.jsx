import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Pages
import Home from "./pages/Home";
import Destination from "./pages/Destinations";
import Crew from "./pages/Crew";
import Technology from "./pages/Technology";

function App() {
  return (
    <Router>
      <div style={{ fontFamily: "'Cormorant Upright', serif" }}>
        {/* Page Content */}
        <div className="pt-16">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/destination" element={<Destination />} />
            <Route path="/crew" element={<Crew />} />

            {/* ✅ Technology routes */}
            <Route path="/technology" element={<Technology />} />
            <Route path="/technology/:id" element={<Technology />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
