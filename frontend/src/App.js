import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import RFPList from './components/RFPList';
import RFPDetails from './components/RFPDetails';
import ProposalList from './components/ProposalList';
import ProposalComparison from './components/ProposalComparison';
import VendorList from './components/VendorList';
import Home from './components/Home';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <nav>
          <Link to="/home">Home</Link>
          <Link to="/">RFPs</Link>
          <Link to="/vendors">Vendors</Link>
        </nav>
        <h1>RFP Management System</h1>
        <Routes>
          <Route path="/" element={<RFPList />} />
          <Route path="/home" element={<Home />} />
          <Route path="/rfps/:id" element={<RFPDetails />} />
          <Route path="/rfps/:id/proposals" element={<ProposalList />} />
          <Route path="/rfps/:id/compare" element={<ProposalComparison />} />
          <Route path="/vendors" element={<VendorList />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;