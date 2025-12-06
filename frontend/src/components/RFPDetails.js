import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import ManualProposalForm from './ManualProposalForm';

const RFPDetails = () => {
  const { id } = useParams();
  const [rfp, setRfp] = useState(null);
  const [vendors, setVendors] = useState([]);
  const [selectedVendors, setSelectedVendors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showManualProposalForm, setShowManualProposalForm] = useState(false);
  const [selectedVendorForProposal, setSelectedVendorForProposal] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);
        const rfpResponse = await fetch(`http://localhost:5000/api/rfps/${id}`);
        if (!rfpResponse.ok) throw new Error('Failed to fetch RFP details');
        const rfpData = await rfpResponse.json();
        setRfp(rfpData);

        const vendorsResponse = await fetch('http://localhost:5000/api/vendors');
        if (!vendorsResponse.ok) throw new Error('Failed to fetch vendors');
        const vendorsData = await vendorsResponse.json();
        setVendors(vendorsData);

      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchData();
    }
  }, [id]);

  const handleVendorSelection = (vendorId) => {
    setSelectedVendors(prev =>
      prev.includes(vendorId)
        ? prev.filter(id => id !== vendorId)
        : [...prev, vendorId]
    );
  };

  const sendRFP = async () => {
    if (selectedVendors.length === 0) {
      alert('Please select at least one vendor');
      return;
    }

    try {
      const response = await fetch(`http://localhost:5000/api/rfps/${id}/send`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ vendorIds: selectedVendors }),
      });

      if (!response.ok) throw new Error('Failed to send RFP');

      const result = await response.json();
      alert(result.message);
      const rfpResponse = await fetch(`http://localhost:5000/api/rfps/${id}`);
      if (rfpResponse.ok) {
        const updatedRfp = await rfpResponse.json();
        setRfp(updatedRfp);
      }

    } catch (err) {
      alert('Error sending RFP: ' + err.message);
    }
  };

  if (loading) return <p>Loading RFP details...</p>;
  if (error) return <p>Error: {error}</p>;
  if (!rfp) return <p>RFP not found</p>;

  return (
    <div>
      <h2>RFP Details</h2>
      <div>
        <h3>{rfp.title}</h3>
        <p><strong>Description:</strong> {rfp.description}</p>
        <p><strong>Budget:</strong> ${rfp.totalBudget}</p>
        <p><strong>Delivery Deadline:</strong> {new Date(rfp.deliveryDeadline).toLocaleDateString()}</p>
        <p><strong>Payment Terms:</strong> {rfp.paymentTerms}</p>
        <p><strong>Warranty:</strong> {rfp.warranty}</p>
        <p><strong>Status:</strong> {rfp.status}</p>
      </div>

      <div>
        <h4>Requirements:</h4>
        <ul>
          {rfp.requirements.map((req, index) => (
            <li key={index}>
              {req.item} - Quantity: {req.quantity}, Specifications: {req.specifications}
              {req.unitPrice && `, Unit Price: $${req.unitPrice}`}
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h4>Select Vendors to Send RFP:</h4>
        {vendors.map(vendor => (
          <div key={vendor._id}>
            <label>
              <input
                type="checkbox"
                checked={selectedVendors.includes(vendor._id)}
                onChange={() => handleVendorSelection(vendor._id)}
              />
              {vendor.name} - {vendor.email}
            </label>
          </div>
        ))}
      </div>

      <button onClick={sendRFP} disabled={rfp.status === 'sent'}>
        {rfp.status === 'sent' ? 'RFP Already Sent' : 'Send RFP'}
      </button>

      <div style={{ marginTop: '30px', padding: '20px', border: '1px solid #ddd', borderRadius: '8px' }}>
        <h4>📄 Manual Proposal Creation (with AI Parsing)</h4>
        <p style={{ color: '#666', marginBottom: '15px' }}>
          Manually create proposals and let AI automatically extract pricing, terms, and conditions from the text.
        </p>

        {!showManualProposalForm ? (
          <button
            onClick={() => setShowManualProposalForm(true)}
            style={{
              padding: '10px 20px',
              backgroundColor: '#28a745',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              fontSize: '16px'
            }}
          >
            🤖 Create Proposal with AI
          </button>
        ) : (
          <div>
            <div style={{ marginBottom: '15px' }}>
              <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
                Select Vendor for Proposal:
              </label>
              <select
                value={selectedVendorForProposal}
                onChange={(e) => setSelectedVendorForProposal(e.target.value)}
                style={{
                  padding: '8px',
                  border: '1px solid #ccc',
                  borderRadius: '4px',
                  width: '300px',
                  fontSize: '16px'
                }}
              >
                <option value="">Choose a vendor...</option>
                {vendors.map(vendor => (
                  <option key={vendor._id} value={vendor._id}>
                    {vendor.name} - {vendor.email}
                  </option>
                ))}
              </select>
            </div>

            {selectedVendorForProposal && (
              <ManualProposalForm
                rfpId={id}
                vendorId={selectedVendorForProposal}
                onProposalAdded={() => {
                  setShowManualProposalForm(false);
                  setSelectedVendorForProposal('');
                }}
              />
            )}

            <button
              onClick={() => {
                setShowManualProposalForm(false);
                setSelectedVendorForProposal('');
              }}
              style={{
                padding: '8px 16px',
                backgroundColor: '#6c757d',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
                marginTop: '10px'
              }}
            >
              Cancel
            </button>
          </div>
        )}
      </div>

      <div style={{ marginTop: '20px' }}>
        <Link
          to={`/rfps/${id}/proposals`}
          style={{
            padding: '10px 20px',
            backgroundColor: '#007bff',
            color: 'white',
            textDecoration: 'none',
            borderRadius: '4px',
            marginRight: '10px'
          }}
        >
          📋 View Proposals
        </Link>
        <Link
          to={`/rfps/${id}/compare`}
          style={{
            padding: '10px 20px',
            backgroundColor: '#fd7e14',
            color: 'white',
            textDecoration: 'none',
            borderRadius: '4px'
          }}
        >
          ⚖️ Compare with AI
        </Link>
      </div>
    </div>
  );
};

export default RFPDetails;