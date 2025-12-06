import React, { useState } from 'react';
import axios from 'axios';

const RFPForm = ({ onRfpCreated }) => {
  const [naturalLanguage, setNaturalLanguage] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await axios.post('http://localhost:5000/api/rfps', { naturalLanguage });
      setMessage('RFP created successfully');
      setNaturalLanguage('');
      if (onRfpCreated) onRfpCreated();
    } catch (error) {
      setMessage('Error creating RFP: ' + error.message);
    }
    setLoading(false);
  };

  return (
    <div style={{
      maxWidth: '800px',
      margin: '0 auto',
      padding: '20px',
      border: '1px solid #ddd',
      borderRadius: '8px',
      backgroundColor: '#f9f9f9',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
    }}>
      <h2 style={{
        textAlign: 'center',
        color: '#333',
        marginBottom: '20px',
        fontSize: '24px'
      }}>Create RFP</h2>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <label htmlFor="naturalLanguage" style={{
            marginBottom: '5px',
            fontWeight: 'bold',
            color: '#555'
          }}>Describe the RFP in natural language</label>
          <textarea
            id="naturalLanguage"
            value={naturalLanguage}
            onChange={(e) => setNaturalLanguage(e.target.value)}
            placeholder="Example: I need to procure laptops and monitors for our new office. Budget is $50,000 total. Need delivery within 30 days. We need 20 laptops with 16GB RAM and 15 monitors 27-inch. Payment terms should be net 30, and we need at least 1 year warranty."
            required
            cols="80"
            rows="8"
            style={{
              padding: '12px',
              border: '1px solid #ccc',
              borderRadius: '4px',
              fontSize: '16px',
              fontFamily: 'Arial, sans-serif',
              lineHeight: '1.5',
              resize: 'vertical',
              width: '100%',
              boxSizing: 'border-box'
            }}
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          style={{
            padding: '12px 20px',
            backgroundColor: loading ? '#ccc' : '#007bff',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            fontSize: '16px',
            cursor: loading ? 'not-allowed' : 'pointer',
            marginTop: '10px',
            transition: 'background-color 0.3s'
          }}
        >
          {loading ? 'Creating...' : 'Create RFP'}
        </button>
      </form>
      {message && (
        <p style={{
          marginTop: '15px',
          textAlign: 'center',
          color: message.includes('Error') ? '#dc3545' : '#28a745',
          fontWeight: 'bold'
        }}>
          {message}
        </p>
      )}
    </div>
  );
};

export default RFPForm;