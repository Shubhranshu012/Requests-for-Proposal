import React from 'react';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      height: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)',
      color: 'white',
      fontFamily: 'Arial, sans-serif',
      animation: 'fadeIn 2s ease-in-out'
    }}>
      <style>
        {`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .home-title {
            fontSize: '3rem';
            marginBottom: '1rem';
            animation: slideIn 1s ease-out 0.5s both;
          }
          .home-description {
            fontSize: '1.2rem';
            marginBottom: '2rem';
            textAlign: 'center';
            animation: slideIn 1s ease-out 1s both;
          }
          .home-buttons {
            textAlign: 'center';
            display: flex;
            gap: 2rem;
            justifyContent: center;
            animation: slideIn 1s ease-out 1.5s both;
          }
          .home-button {
            padding: 0.75rem 1.5rem;
            color: white;
            textDecoration: none;
            borderRadius: 8px;
            fontSize: 1.1rem;
            fontWeight: bold;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            transition: all 0.3s ease;
            boxShadow: 0 4px 8px rgba(0,0,0,0.2);
            border: none;
            cursor: pointer;
            display: inline-block;
            textAlign: center;
            width: 180px;
          }
          .home-button:hover {
            transform: translateY(-3px) scale(1.05);
            boxShadow: 0 8px 16px rgba(0,0,0,0.3);
          }
          @keyframes slideIn {
            from { opacity: 0; transform: translateY(30px); }
            to { opacity: 1; transform: translateY(0); }
          }
        `}
      </style>
      <h1 className="home-title">Welcome to RFP Management System</h1>
      <p className="home-description">
        Efficiently manage your Requests for Proposals with AI-powered insights.
      </p>
      <div className="home-buttons">
        <Link to="/" className="home-button">View RFPs</Link>
        <Link to="/vendors" className="home-button">Manage Vendors</Link>
      </div>

      <div style={{ marginTop: '3rem', textAlign: 'center' }}>
        <h2 style={{ color: 'white', marginBottom: '1.5rem', fontSize: '1.8rem' }}>AI-Powered Features</h2>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <div style={{
            background: 'rgba(255,255,255,0.1)',
            padding: '1rem',
            borderRadius: '8px',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(255,255,255,0.2)',
            minWidth: '200px'
          }}>
            <h3 style={{ color: 'white', margin: '0 0 0.5rem 0', fontSize: '1.2rem' }}>🤖 AI RFP Creation</h3>
            <p style={{ color: 'white', margin: '0 0 1rem 0', fontSize: '0.9rem' }}>
              Describe your RFP in natural language and AI will structure it automatically
            </p>
            <Link to="/" style={{
              background: 'linear-gradient(135deg, #28a745 0%, #20c997 100%)',
              color: 'white',
              padding: '0.5rem 1rem',
              borderRadius: '6px',
              textDecoration: 'none',
              fontSize: '0.9rem',
              fontWeight: 'bold',
              display: 'inline-block',
              transition: 'all 0.3s ease'
            }}>Create RFP with AI</Link>
          </div>

          <div style={{
            background: 'rgba(255,255,255,0.1)',
            padding: '1rem',
            borderRadius: '8px',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(255,255,255,0.2)',
            minWidth: '200px'
          }}>
            <h3 style={{ color: 'white', margin: '0 0 0.5rem 0', fontSize: '1.2rem' }}>📊 AI Proposal Analysis</h3>
            <p style={{ color: 'white', margin: '0 0 1rem 0', fontSize: '0.9rem' }}>
              AI automatically parses proposal text and extracts pricing, terms, and conditions
            </p>
            <Link to="/" style={{
              background: 'linear-gradient(135deg, #007bff 0%, #6610f2 100%)',
              color: 'white',
              padding: '0.5rem 1rem',
              borderRadius: '6px',
              textDecoration: 'none',
              fontSize: '0.9rem',
              fontWeight: 'bold',
              display: 'inline-block',
              transition: 'all 0.3s ease'
            }}>Analyze Proposals</Link>
          </div>

          <div style={{
            background: 'rgba(255,255,255,0.1)',
            padding: '1rem',
            borderRadius: '8px',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(255,255,255,0.2)',
            minWidth: '200px'
          }}>
            <h3 style={{ color: 'white', margin: '0 0 0.5rem 0', fontSize: '1.2rem' }}>⚖️ AI Comparison</h3>
            <p style={{ color: 'white', margin: '0 0 1rem 0', fontSize: '0.9rem' }}>
              AI compares multiple proposals and provides scores with detailed recommendations
            </p>
            <Link to="/" style={{
              background: 'linear-gradient(135deg, #fd7e14 0%, #e83e8c 100%)',
              color: 'white',
              padding: '0.5rem 1rem',
              borderRadius: '6px',
              textDecoration: 'none',
              fontSize: '0.9rem',
              fontWeight: 'bold',
              display: 'inline-block',
              transition: 'all 0.3s ease'
            }}>Compare with AI</Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;