import "./App.css";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import Home from "./pages/Home";
import Users from "./pages/Users";
import Products from "./pages/Products";

function App() {
  const navStyle = {
    position: "fixed",
    top: 10,
    right: 15,
  };

  const pageStyle = {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "column",
  };

  const linkStyle = {
    marginLeft: 10,
    textDecoration: "none",
    fontWeight: "bold",
  };

  return (
    <BrowserRouter>
      {/* Navigation */}
      <div style={navStyle}>
        <Link to="/" style={linkStyle}>Home</Link>
        <Link to="/users" style={linkStyle}>Users</Link>
        <Link to="/products" style={linkStyle}>Products</Link>
      </div>

      {/* Pages */}
      <div style={pageStyle}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/users" element={<Users />} />
          <Route path="/products" element={<Products />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
