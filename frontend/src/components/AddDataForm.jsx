import { useState } from 'react';
import { postData } from '../api';
import '../styles/AddDataForm.css';

export default function AddDataForm({ endpoint, fields, onClose, onAdd }) {
  const [formData, setFormData] = useState({});
  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await postData(endpoint, formData);
      if (res?.message) {
        setMessage(res.message);
        await onAdd(); // reload table data
      } else {
        setMessage('Unexpected response from server');
      }
    } catch (err) {
      console.error('Error adding data:', err);
      setMessage(err.message || 'Failed to add data');
    }
  };

  return (
    <div className="form-modal">
      <div className="form-container">
        <h3>Add New Entry</h3>
        <form onSubmit={handleSubmit}>
          {fields.map((f) => (
            <div key={f.name} className="form-field">
              <label>{f.label}</label>
              <input
                type="text"
                name={f.name}
                onChange={handleChange}
                required
              />
            </div>
          ))}
          <button type="submit">Add</button>
          <button type="button" onClick={onClose}>Cancel</button>
        </form>
        {message && <p className="status-message">{message}</p>}
      </div>
    </div>
  );
}
