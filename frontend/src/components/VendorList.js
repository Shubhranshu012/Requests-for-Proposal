import React, { useState, useEffect } from 'react';
import VendorForm from './VendorForm';

const VendorList = () => {
  const [vendors, setVendors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchVendors = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/vendors');
      if (!response.ok) throw new Error('Failed to fetch vendors');
      const data = await response.json();
      setVendors(data);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVendors();
  }, []);

  const deleteVendor = async (id) => {
    try {
      const response = await fetch(`http://localhost:5000/api/vendors/${id}`, {
        method: 'DELETE',
      });
      if (!response.ok) throw new Error('Failed to delete vendor');
      setVendors(vendors.filter(v => v._id !== id));
    } catch (err) {
      setError(err.message);
    }
  };

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div>
      <h2>Vendor List</h2>
      <VendorForm onVendorAdded={fetchVendors} />
      <ul>
        {vendors.map(vendor => (
          <li key={vendor._id}>
            <span>{vendor.name} - {vendor.email}</span>
            <button onClick={() => deleteVendor(vendor._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default VendorList;