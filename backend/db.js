import mysql from 'mysql2';
export const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'Abhi$0203',        // your MySQL password
  database: 'military_db',
  port: 3306 
});

db.connect(err => {
  if (err) console.error('DB connection failed:', err);
  else console.log('✅ Connected to military_db');
});
