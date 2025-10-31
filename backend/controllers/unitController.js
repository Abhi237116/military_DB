import { db } from '../db.js';

// ✅ Fetch all units (corrected table name)
export const getUnits = (req, res) => {
  const q = 'SELECT * FROM unit';
  db.query(q, (err, data) => {
    if (err) return res.status(500).json(err);
    res.json(data);
  });
};

// ✅ Add new unit (corrected table name)
export const addUnit = (req, res) => {
  const { U_name, Branch, cmd_off_id, location } = req.body;

  if (!U_name || !Branch || !cmd_off_id || !location)
    return res.status(400).json({ message: 'All fields are required' });

  // check for duplicates
  const check = 'SELECT * FROM unit WHERE U_name=? AND Branch=? AND cmd_off_id=? AND location=?';
  db.query(check, [U_name, Branch, cmd_off_id, location], (err, rows) => {
    if (err) return res.status(500).json(err);
    if (rows.length > 0) return res.status(400).json({ message: 'Duplicate unit found' });

    const insertQ = 'INSERT INTO unit (U_name, Branch, cmd_off_id, location) VALUES (?, ?, ?, ?)';
    db.query(insertQ, [U_name, Branch, cmd_off_id, location], (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: 'Unit added successfully' });
    });
  });
};
