import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

const ProposalList = () => {
  const { id } = useParams();
  const [proposals, setProposals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProposals = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await fetch(`http://localhost:5000/api/proposals?rfpId=${id}`);
        if (!response.ok) throw new Error('Failed to fetch proposals');
        const data = await response.json();
        setProposals(data);

      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchProposals();
    }
  }, [id]);


  if (loading) return <p>Loading proposals...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
      <h2 style={{ color: '#333', marginBottom: '20px' }}>📋 Proposals for RFP</h2>
      {proposals.length === 0 ? (
        <div style={{
          textAlign: 'center',
          padding: '40px',
          backgroundColor: '#f8f9fa',
          borderRadius: '8px',
          margin: '20px 0'
        }}>
          <h3 style={{ color: '#6c757d', marginBottom: '15px' }}>No Proposals Found</h3>
          <p style={{ color: '#6c757d', marginBottom: '20px' }}>
            You need to create proposals first. You can create them manually using AI parsing.
          </p>
          <Link
            to={`/rfps/${id}`}
            style={{
              backgroundColor: '#28a745',
              color: 'white',
              padding: '12px 24px',
              textDecoration: 'none',
              borderRadius: '6px',
              fontSize: '16px',
              fontWeight: 'bold',
              display: 'inline-block',
              transition: 'background-color 0.3s'
            }}
          >
            🤖 Create Proposals with AI
          </Link>
          <p style={{ color: '#6c757d', marginTop: '15px', fontSize: '14px' }}>
            Or wait for vendors to respond via email (automatic processing)
          </p>
        </div>
      ) : (
        <div>
          <div style={{ marginBottom: '20px', textAlign: 'center', display: 'flex', gap: '15px', justifyContent: 'center' }}>
            <Link
              to={`/rfps/${id}`}
              style={{
                backgroundColor: '#28a745',
                color: 'white',
                padding: '10px 20px',
                textDecoration: 'none',
                borderRadius: '6px',
                fontSize: '14px',
                fontWeight: 'bold',
                display: 'inline-block'
              }}
            >
              ➕ Add More Proposals
            </Link>
            {proposals.length >= 2 && (
              <Link
                to={`/rfps/${id}/compare`}
                style={{
                  backgroundColor: '#fd7e14',
                  color: 'white',
                  padding: '10px 20px',
                  textDecoration: 'none',
                  borderRadius: '6px',
                  fontSize: '14px',
                  fontWeight: 'bold',
                  display: 'inline-block'
                }}
              >
                🤖 Run AI Comparison
              </Link>
            )}
          </div>

          <div style={{ display: 'grid', gap: '15px' }}>
            {proposals.map(proposal => (
              <div key={proposal._id} style={{
                border: '1px solid #dee2e6',
                borderRadius: '8px',
                padding: '20px',
                backgroundColor: 'white',
                boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
              }}>
                <h3 style={{ color: '#333', marginBottom: '10px' }}>{proposal.vendorId?.name || 'Unknown Vendor'}</h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '10px', marginBottom: '15px' }}>
                  <div>
                    <strong>Total Price:</strong> {proposal.parsedData?.totalPrice ? `$${proposal.parsedData.totalPrice}` : 'N/A'}
                  </div>
                  <div>
                    <strong>Delivery Time:</strong> {proposal.parsedData?.deliveryTerms || 'N/A'}
                  </div>
                  <div>
                    <strong>Payment Terms:</strong> {proposal.parsedData?.paymentTerms || 'N/A'}
                  </div>
                  <div>
                    <strong>Warranty:</strong> {proposal.parsedData?.warranty || 'N/A'}
                  </div>
                  <div>
                    <strong>AI Score:</strong>
                    <span style={{
                      fontWeight: 'bold',
                      color: proposal.aiScore >= 80 ? '#28a745' : proposal.aiScore >= 60 ? '#ffc107' : '#dc3545',
                      marginLeft: '5px'
                    }}>
                      {proposal.aiScore ? `${proposal.aiScore}/100` : 'Not scored'}
                    </span>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '10px' }}>
                  <button
                    onClick={() => handleViewDetails(proposal._id)}
                    style={{
                      padding: '8px 16px',
                      backgroundColor: '#007bff',
                      color: 'white',
                      border: 'none',
                      borderRadius: '4px',
                      cursor: 'pointer'
                    }}
                  >
                    View Details
                  </button>
                  <Link
                    to={`/rfps/${id}/compare`}
                    style={{
                      padding: '8px 16px',
                      backgroundColor: '#fd7e14',
                      color: 'white',
                      textDecoration: 'none',
                      borderRadius: '4px',
                      display: 'inline-block',
                      textAlign: 'center'
                    }}
                  >
                    ⚖️ Compare All
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProposalList;