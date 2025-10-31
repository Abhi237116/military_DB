import { db } from '../db.js';

// Get all trainings
export const getTraining = (req, res) => {
  const q = `
    SELECT 
      T.training_id,
      T.training_name,
      T.duration,
      T.start_date,
      T.end_date,
      CONCAT(P.F_name, ' ', P.L_name) AS personnel_name
    FROM Training T
    JOIN Personnel P ON T.t_p_id = P.p_id
  `;
  db.query(q, (err, data) => {
    if (err) return res.status(500).json(err);
    res.json(data);
  });
};

// Add new training
export const addTraining = (req, res) => {
  const { training_name, duration, start_date, end_date, t_p_id } = req.body;
  const q = `
    INSERT INTO Training (training_name, duration, start_date, end_date, t_p_id)
    VALUES (?, ?, ?, ?, ?)
  `;
  db.query(q, [training_name, duration, start_date, end_date, t_p_id], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: 'Training added successfully' });
  });
};
