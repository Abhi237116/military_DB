import { db } from '../db.js';

// ✅ Fetch all equipment
export const getEquipment = (req, res) => {
  const q = 'SELECT * FROM Equipment';
  db.query(q, (err, data) => {
    if (err) return res.status(500).json(err);
    res.json(data);
  });
};

// ✅ Add new equipment
export const addEquipment = (req, res) => {
  const { e_name, e_type, unit_id } = req.body;

  if (!e_name || !e_type || !unit_id)
    return res.status(400).json({ message: 'All fields are required' });

  // check for duplicates
  const check = 'SELECT * FROM Equipment WHERE e_name=? AND e_type=? AND unit_id=?';
  db.query(check, [e_name, e_type, unit_id], (err, rows) => {
    if (err) return res.status(500).json(err);
    if (rows.length > 0)
      return res.status(400).json({ message: 'Duplicate equipment found' });

    // insert new record
    const insertQ = 'INSERT INTO Equipment (e_name, e_type, unit_id) VALUES (?, ?, ?)';
    db.query(insertQ, [e_name, e_type, unit_id], (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: 'Equipment added successfully' });
    });
  });
};
