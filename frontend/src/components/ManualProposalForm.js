import React, { useState } from 'react';
import axios from 'axios';

const ManualProposalForm = ({ rfpId, vendorId, onProposalAdded }) => {
  const [formData, setFormData] = useState({
    rawResponse: '',
    attachments: []
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleAttachmentChange = (e) => {
    const files = Array.from(e.target.files);
    const fileContents = files.map(file => {
      return new Promise((resolve) => {
        const reader = new FileReader();
        reader.onload = (e) => resolve(e.target.result);
        reader.readAsText(file);
      });
    });

    Promise.all(fileContents).then(contents => {
      setFormData({ ...formData, attachments: contents });
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await axios.post('http://localhost:5000/api/proposals', {
        ...formData,
        rfpId,
        vendorId
      });
      setMessage('Proposal created successfully with AI parsing!');
      setFormData({ rawResponse: '', attachments: [] });
      if (onProposalAdded) onProposalAdded();
    } catch (error) {
      setMessage('Error creating proposal: ' + error.message);
    }
    setLoading(false);
  };

  return (
    <div style={{
      maxWidth: '600px',
      margin: '0 auto',
      padding: '20px',
      border: '1px solid #ddd',
      borderRadius: '8px',
      backgroundColor: '#f9f9f9',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
    }}>
      <h3 style={{
        textAlign: 'center',
        color: '#333',
        marginBottom: '20px'
      }}>Manual Proposal Creation (with AI Parsing)</h3>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <label htmlFor="rawResponse" style={{
            marginBottom: '5px',
            fontWeight: 'bold',
            color: '#555'
          }}>Proposal Text (AI will parse this)</label>
          <textarea
            id="rawResponse"
            name="rawResponse"
            value={formData.rawResponse}
            onChange={handleChange}
            placeholder="Paste the proposal text here. AI will extract pricing, terms, etc."
            required
            rows="8"
            style={{
              padding: '10px',
              border: '1px solid #ccc',
              borderRadius: '4px',
              fontSize: '16px',
              width: '100%',
              boxSizing: 'border-box',
              fontFamily: 'inherit'
            }}
          />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <label htmlFor="attachments" style={{
            marginBottom: '5px',
            fontWeight: 'bold',
            color: '#555'
          }}>Attachments (optional)</label>
          <input
            type="file"
            id="attachments"
            name="attachments"
            multiple
            accept=".txt,.pdf,.doc,.docx"
            onChange={handleAttachmentChange}
            style={{
              padding: '10px',
              border: '1px solid #ccc',
              borderRadius: '4px',
              fontSize: '16px',
              width: '100%',
              boxSizing: 'border-box'
            }}
          />
          <small style={{ color: '#666', marginTop: '5px' }}>
            AI will also analyze attached documents for proposal details
          </small>
        </div>
        <button
          type="submit"
          disabled={loading}
          style={{
            padding: '12px 20px',
            backgroundColor: loading ? '#ccc' : '#28a745',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            fontSize: '16px',
            cursor: loading ? 'not-allowed' : 'pointer',
            marginTop: '10px',
            transition: 'background-color 0.3s'
          }}
        >
          {loading ? 'Processing with AI...' : 'Create Proposal with AI'}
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

export default ManualProposalForm;