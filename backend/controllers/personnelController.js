import { db } from '../db.js';

// ✅ Fetch all personnel (consistent with your unitController structure)
export const getPersonnel = (req, res) => {
  const q = 'SELECT * FROM Personnel';
  db.query(q, (err, data) => {
    if (err) return res.status(500).json(err);
    res.json(data);
  });
};

// ✅ Add new personnel (follows the exact same clean logic style)
export const addPersonnel = (req, res) => {
  const { F_name, M_name, L_name, P_rank, Age, Gender, unit_id } = req.body;

  // Check for missing fields
  if (!F_name || !L_name || !P_rank || !Age || !Gender || !unit_id)
    return res.status(400).json({ message: 'All fields are required' });

  // Check for duplicates
  const check = `
    SELECT * FROM Personnel 
    WHERE F_name=? AND L_name=? AND P_rank=? AND Age=? AND Gender=? AND unit_id=?;
  `;
  db.query(check, [F_name, L_name, P_rank, Age, Gender, unit_id], (err, rows) => {
    if (err) return res.status(500).json(err);
    if (rows.length > 0)
      return res.status(400).json({ message: 'Duplicate personnel found' });

    // Insert new personnel
    const insertQ = `
      INSERT INTO Personnel (F_name, M_name, L_name, P_rank, Age, Gender, unit_id)
      VALUES (?, ?, ?, ?, ?, ?, ?);
    `;
    db.query(insertQ, [F_name, M_name || '', L_name, P_rank, Age, Gender, unit_id], (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: 'Personnel added successfully' });
    });
  });
};
