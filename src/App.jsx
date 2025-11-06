import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css'; // Bootstrap CSS
import Menu from "./components/Menu";

// Example placeholder components (replace with your real pages)
const Home = () => <h2>Welcome to Originalworld</h2>;
const Customers = () => <h2>Customers Page</h2>;
const Inventory = () => <h2>Inventory Page</h2>;
const Product = () => <h2>Product Page</h2>;
const Sales = () => <h2>Sales Page</h2>;
const Supplier = () => <h2>Supplier Page</h2>;

const App = () => {
  return (
    <Router>
      <Menu /> {/* Navbar at the top */}
      <div className="container mt-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/Customers" element={<Customers />} />
          <Route path="/Inventory" element={<Inventory />} />
          <Route path="/Product" element={<Product />} />
          <Route path="/Sales" element={<Sales />} />
          <Route path="/Supplier" element={<Supplier />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;
