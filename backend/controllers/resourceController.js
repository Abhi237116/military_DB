import { db } from '../db.js';

export const getResources = (req, res) => {
  db.query('SELECT * FROM resource', (err, data) => {
    if (err) return res.status(500).json(err);
    res.json(data);
  });
};

export const addResource = (req, res) => {
  const { resource_name, quantity, category } = req.body;

  if (!resource_name || !quantity || !category)
    return res.status(400).json({ message: 'All fields are required' });

  const check = 'SELECT * FROM resource WHERE resource_name=? AND category=?';
  db.query(check, [resource_name, category], (err, rows) => {
    if (err) return res.status(500).json(err);
    if (rows.length > 0) return res.status(400).json({ message: 'Duplicate resource found' });

    const insertQ = 'INSERT INTO resource (resource_name, quantity, category) VALUES (?, ?, ?)';
    db.query(insertQ, [resource_name, quantity, category], (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: 'Resource added successfully' });
    });
  });
};
