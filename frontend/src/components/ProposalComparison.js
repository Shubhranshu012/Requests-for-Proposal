import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';

const ProposalComparison = () => {
  const { id: rfpId } = useParams();
  const [proposals, setProposals] = useState([]);
  const [comparisons, setComparisons] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (rfpId) {
      fetchProposals();
    }
  }, [rfpId]);

  const fetchProposals = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await axios.get(`http://localhost:5000/api/proposals?rfpId=${rfpId}`);
      setProposals(response.data);
    } catch (err) {
      setError('Error fetching proposals: ' + err.message);
    } finally {
      setLoading(false);
    }
  };


  const triggerAIComparison = async () => {
    if (proposals.length < 2) {
      setError('Need at least 2 proposals to compare');
      return;
    }
    setLoading(true);
    setError('');
    try {
      const proposalIds = proposals.map(p => p._id);
      const response = await axios.post('http://localhost:5000/api/comparisons', { proposalIds });
      setComparisons(response.data);
      await fetchProposals();
    } catch (err) {
      setError('Error triggering AI comparison: ' + err.message);
    } finally {
      setLoading(false);
    }
  };


  return (
    <div style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
      <h2 style={{ color: '#333', marginBottom: '20px' }}>🤖 AI Proposal Comparison</h2>
      {loading && <p style={{ color: '#007bff' }}>Loading proposals...</p>}
      {error && <p style={{ color: 'red', backgroundColor: '#f8d7da', padding: '10px', borderRadius: '4px' }}>{error}</p>}

      {proposals.length === 0 && !loading && (
        <div style={{
          textAlign: 'center',
          padding: '40px',
          backgroundColor: '#f8f9fa',
          borderRadius: '8px',
          margin: '20px 0'
        }}>
          <h3 style={{ color: '#6c757d' }}>No Proposals Found</h3>
          <p style={{ color: '#6c757d', marginBottom: '20px' }}>
            You need to create proposals first before you can compare them with AI.
          </p>
          <p style={{ color: '#6c757d' }}>
            Go back to the RFP details page to create proposals manually or wait for email responses.
          </p>
        </div>
      )}
      {proposals.length > 0 && (
        <div style={{ overflowX: 'auto', marginBottom: '20px' }}>
          <table style={{
            width: '100%',
            borderCollapse: 'collapse',
            backgroundColor: 'white',
            boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
            borderRadius: '8px',
            overflow: 'hidden'
          }}>
            <thead>
              <tr style={{ backgroundColor: '#f8f9fa' }}>
                <th style={{ padding: '12px', textAlign: 'left', borderBottom: '2px solid #dee2e6', fontWeight: 'bold' }}>Vendor Name</th>
                <th style={{ padding: '12px', textAlign: 'left', borderBottom: '2px solid #dee2e6', fontWeight: 'bold' }}>Total Price</th>
                <th style={{ padding: '12px', textAlign: 'left', borderBottom: '2px solid #dee2e6', fontWeight: 'bold' }}>Delivery Time</th>
                <th style={{ padding: '12px', textAlign: 'left', borderBottom: '2px solid #dee2e6', fontWeight: 'bold' }}>Payment Terms</th>
                <th style={{ padding: '12px', textAlign: 'left', borderBottom: '2px solid #dee2e6', fontWeight: 'bold' }}>Warranty</th>
                <th style={{ padding: '12px', textAlign: 'left', borderBottom: '2px solid #dee2e6', fontWeight: 'bold' }}>AI Score</th>
                <th style={{ padding: '12px', textAlign: 'left', borderBottom: '2px solid #dee2e6', fontWeight: 'bold' }}>AI Recommendation</th>
                <th style={{ padding: '12px', textAlign: 'left', borderBottom: '2px solid #dee2e6', fontWeight: 'bold' }}>Additional Details</th>
              </tr>
            </thead>
            <tbody>
              {proposals.map((proposal, index) => (
                <tr key={proposal._id} style={{ backgroundColor: index % 2 === 0 ? '#fff' : '#f8f9fa' }}>
                  <td style={{ padding: '12px', borderBottom: '1px solid #dee2e6' }}>{proposal.vendorId?.name || 'N/A'}</td>
                  <td style={{ padding: '12px', borderBottom: '1px solid #dee2e6' }}>
                    {proposal.parsedData?.totalPrice ? `$${proposal.parsedData.totalPrice}` : 'N/A'}
                  </td>
                  <td style={{ padding: '12px', borderBottom: '1px solid #dee2e6' }}>{proposal.parsedData?.deliveryTerms || 'N/A'}</td>
                  <td style={{ padding: '12px', borderBottom: '1px solid #dee2e6' }}>{proposal.parsedData?.paymentTerms || 'N/A'}</td>
                  <td style={{ padding: '12px', borderBottom: '1px solid #dee2e6' }}>{proposal.parsedData?.warranty || 'N/A'}</td>
                  <td style={{
                    padding: '12px',
                    borderBottom: '1px solid #dee2e6',
                    fontWeight: 'bold',
                    color: proposal.aiScore >= 80 ? '#28a745' : proposal.aiScore >= 60 ? '#ffc107' : '#dc3545'
                  }}>
                    {proposal.aiScore ? `${proposal.aiScore}/100` : 'Not scored yet'}
                  </td>
                  <td style={{ padding: '12px', borderBottom: '1px solid #dee2e6' }}>{proposal.aiRecommendation || 'N/A'}</td>
                  <td style={{ padding: '12px', borderBottom: '1px solid #dee2e6' }}>
                    {proposal.parsedData?.additionalConditions && <p style={{ margin: '0 0 8px 0' }}>{proposal.parsedData.additionalConditions}</p>}
                    {proposal.parsedData?.itemPrices && (
                      <ul style={{ margin: 0, paddingLeft: '20px' }}>
                        {proposal.parsedData.itemPrices.map((item, idx) => (
                          <li key={idx} style={{ marginBottom: '4px' }}>
                            {item.item}: ${item.price} {item.notes && `(${item.notes})`}
                          </li>
                        ))}
                      </ul>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {proposals.length >= 2 && (
        <div style={{ marginTop: '20px' }}>
          <button
            onClick={triggerAIComparison}
            disabled={loading}
            style={{
              padding: '10px 20px',
              backgroundColor: loading ? '#ccc' : '#007bff',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: loading ? 'not-allowed' : 'pointer',
              fontSize: '16px'
            }}
          >
            {loading ? 'Running AI Comparison...' : 'Run AI Comparison'}
          </button>
        </div>
      )}
      {comparisons.length > 0 && (
        <div style={{ marginTop: '20px', padding: '15px', backgroundColor: '#f8f9fa', borderRadius: '8px' }}>
          <h3>🤖 AI Comparison Results</h3>
          <div style={{ display: 'grid', gap: '10px' }}>
            {comparisons.map((comp, index) => (
              <div key={index} style={{
                padding: '10px',
                border: '1px solid #dee2e6',
                borderRadius: '4px',
                backgroundColor: 'white'
              }}>
                <p><strong>Proposal {index + 1}:</strong></p>
                <p><strong>AI Score:</strong> {comp.aiScore}/100</p>
                <p><strong>AI Recommendation:</strong> {comp.aiRecommendation}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProposalComparison;