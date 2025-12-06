import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import RFPForm from './RFPForm';

const RFPList = () => {
  const [rfps, setRfps] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showCreateForm, setShowCreateForm] = useState(false);

  const fetchRfps = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/rfps');
      setRfps(response.data);
    } catch (err) {
      setError('Error fetching RFPs: ' + err.message);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchRfps();
  }, []);

  if (loading) return <p>Loading RFPs...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div>
      <h2>RFP List</h2>
      <button
        onClick={() => setShowCreateForm(!showCreateForm)}
        style={{
          padding: '10px 20px',
          backgroundColor: '#28a745',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer',
          marginBottom: '20px',
          fontSize: '16px'
        }}
      >
        {showCreateForm ? 'Hide Create Form' : '🤖 Create RFP with AI'}
      </button>

      {showCreateForm && (
        <div style={{ marginBottom: '30px', padding: '20px', border: '1px solid #ddd', borderRadius: '8px' }}>
          <RFPForm onRfpCreated={fetchRfps} />
        </div>
      )}

      <ul>
        {rfps.map(rfp => (
          <li key={rfp._id} style={{ marginBottom: '20px', border: '1px solid #ccc', padding: '15px', borderRadius: '8px' }}>
            <Link to={`/rfps/${rfp._id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
              <h3>{rfp.title}</h3>
              <p>{rfp.description}</p>
              <p>Status: {rfp.status}</p>
            </Link>
            <div style={{ marginTop: '10px' }}>
              <Link
                to={`/rfps/${rfp._id}/proposals`}
                style={{
                  padding: '5px 10px',
                  backgroundColor: '#007bff',
                  color: 'white',
                  textDecoration: 'none',
                  borderRadius: '4px',
                  marginRight: '10px'
                }}
              >
                View Proposals
              </Link>
              <Link
                to={`/rfps/${rfp._id}/compare`}
                style={{
                  padding: '5px 10px',
                  backgroundColor: '#fd7e14',
                  color: 'white',
                  textDecoration: 'none',
                  borderRadius: '4px'
                }}
              >
                ⚖️ Compare with AI
              </Link>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default RFPList;