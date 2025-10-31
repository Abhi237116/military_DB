import { db } from '../db.js';

export const getMaintenance = (req, res) => {
  db.query('SELECT * FROM Maintenance_Record', (err, data) => {
    if (err) return res.status(500).json(err);
    res.json(data);
  });
};

export const addMaintenance = (req, res) => {
  const { equip_id, m_type, service_rec, assign_tech } = req.body;

  const check = `
    SELECT * FROM Maintenance_Record 
    WHERE equip_id=? AND m_type=? AND service_rec=? AND assign_tech=?`;
  db.query(check, [equip_id, m_type, service_rec, assign_tech], (err, rows) => {
    if (err) return res.status(500).json(err);
    if (rows.length > 0) return res.status(400).json({ message: 'Duplicate maintenance record found' });

    const q = `
      INSERT INTO Maintenance_Record (equip_id, m_type, service_rec, assign_tech)
      VALUES (?, ?, ?, ?)
    `;
    db.query(q, [equip_id, m_type, service_rec, assign_tech], (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: 'Maintenance record added successfully' });
    });
  });
};
