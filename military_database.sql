-- =========================================================
--   MILITARY DATABASE MANAGEMENT SYSTEM
--   Complete SQL Setup Script
-- =========================================================

DROP DATABASE IF EXISTS military_db;
CREATE DATABASE military_db;
USE military_db;

-- =========================================================
-- 1️⃣ TABLES CREATION
-- =========================================================

-- UNIT table
CREATE TABLE Unit (
    u_id INT PRIMARY KEY AUTO_INCREMENT,
    U_name VARCHAR(100),
    Branch VARCHAR(100),
    cmd_off_id INT,
    location VARCHAR(200)
);

-- LOCATION as a multivalued attribute for Unit
CREATE TABLE Unit_Location (
    u_id INT,
    location_name VARCHAR(200),
    FOREIGN KEY (u_id) REFERENCES Unit(u_id)
);

-- PERSONNEL table with composite attribute p_name (split into F, M, L)
CREATE TABLE Personnel (
    p_id INT PRIMARY KEY AUTO_INCREMENT,
    F_name VARCHAR(50),
    M_name VARCHAR(50),
    L_name VARCHAR(50),
    P_rank VARCHAR(50),
    Age INT,
    Gender VARCHAR(10),
    unit_id INT,
    FOREIGN KEY (unit_id) REFERENCES Unit(u_id)
);

-- EQUIPMENT table
CREATE TABLE Equipment (
    e_id INT PRIMARY KEY AUTO_INCREMENT,
    e_name VARCHAR(100),
    e_type VARCHAR(100),
    unit_id INT,
    FOREIGN KEY (unit_id) REFERENCES Unit(u_id)
);

-- MAINTENANCE RECORD table
CREATE TABLE Maintenance_Record (
    m_id INT PRIMARY KEY AUTO_INCREMENT,
    equip_id INT,
    m_type VARCHAR(100),
    service_rec VARCHAR(200),
    assign_tech VARCHAR(100),
    FOREIGN KEY (equip_id) REFERENCES Equipment(e_id)
);

-- RESOURCE table (duration derived from start & end date)
CREATE TABLE Resource (
    alloc_id INT PRIMARY KEY AUTO_INCREMENT,
    assigned_p_id INT,
    assigned_unit_id INT,
    resource_name VARCHAR(100),
    start_date DATE,
    end_date DATE,
    FOREIGN KEY (assigned_p_id) REFERENCES Personnel(p_id),
    FOREIGN KEY (assigned_unit_id) REFERENCES Unit(u_id)
);

CREATE TABLE Training (
    training_id INT,
    t_p_id INT,
    training_name VARCHAR(100),
    duration INT,
    start_date DATE,
    end_date DATE,
    PRIMARY KEY (t_p_id, training_id),
    FOREIGN KEY (t_p_id) REFERENCES Personnel(p_id) ON DELETE CASCADE
);

-- =========================================================
-- 2️⃣ INSERT SAMPLE DATA
-- =========================================================

INSERT INTO Unit (U_name, Branch, cmd_off_id, location) VALUES
('Alpha Battalion', 'Infantry', 101, 'Delhi'),
('Bravo Squadron', 'Air Force', 102, 'Bangalore'),
('Charlie Regiment', 'Armored', 103, 'Pune'),
('Delta Company', 'Navy', 104, 'Mumbai'),
('Echo Wing', 'Signals', 105, 'Hyderabad');

INSERT INTO Unit_Location VALUES
(1, 'Delhi'),
(1, 'Gurgaon'),
(2, 'Bangalore'),
(3, 'Pune'),
(4, 'Mumbai'),
(5, 'Hyderabad');

INSERT INTO Personnel (F_name, M_name, L_name, P_rank, Age, Gender, unit_id) VALUES
('Ravi', 'Kumar', 'Singh', 'Captain', 34, 'M', 1),
('Anjali', 'Devi', 'Nair', 'Lieutenant', 29, 'F', 2),
('Arjun', 'P.', 'Rao', 'Major', 40, 'M', 3),
('Sneha', 'Raj', 'Iyer', 'Commander', 36, 'F', 4),
('Vikram', 'Das', 'Patel', 'Colonel', 45, 'M', 5),
('Meera', 'S.', 'Menon', 'Lieutenant', 28, 'F', 1);

INSERT INTO Equipment (e_name, e_type, unit_id) VALUES
('T-90 Tank', 'Armored Vehicle', 3),
('INS Chakra', 'Submarine', 4),
('Mig-29', 'Fighter Jet', 2),
('Signal Jammer', 'Communication', 5),
('Rifle AK-47', 'Weapon', 1),
('Drone X2', 'Surveillance', 2);

INSERT INTO Maintenance_Record (equip_id, m_type, service_rec, assign_tech) VALUES
(1, 'Engine Overhaul', 'Completed 2025-01-10', 'Technician A'),
(2, 'Sonar Calibration', 'Completed 2025-02-14', 'Technician B'),
(3, 'Engine Tune-up', 'Due 2025-10-20', 'Technician C'),
(4, 'Antenna Upgrade', 'Completed 2025-05-15', 'Technician D'),
(5, 'Barrel Replacement', 'Completed 2025-03-09', 'Technician E');

INSERT INTO Resource (assigned_p_id, assigned_unit_id, resource_name, start_date, end_date) VALUES
(1, 1, 'Medical Supplies', '2025-01-10', '2025-01-20'),
(2, 2, 'Ammo Crates', '2025-02-05', '2025-02-10'),
(3, 3, 'Fuel Containers', '2025-03-01', '2025-03-15'),
(4, 4, 'Communication Sets', '2025-04-05', '2025-04-09'),
(5, 5, 'Ration Packs', '2025-05-10', '2025-05-20'),
(6, 1, 'Uniform Kits', '2025-06-01', '2025-06-08');

INSERT INTO Training (training_id, t_p_id, training_name, start_date, end_date) VALUES
(1, 1, 'Leadership Development', '2025-01-10', '2025-02-10'),
(2, 2, 'Combat Strategy', '2025-03-01', '2025-03-30'),
(3, 3, 'Advanced Tactical Operations', '2025-04-05', '2025-05-05'),
(4, 4, 'Cyber Warfare Training', '2025-06-10', '2025-07-10'),
(5, 5, 'Military Logistics', '2025-08-01', '2025-09-01'),
(6, 6, 'First Aid & Rescue', '2025-09-15', '2025-10-10');

-- =========================================================
-- 3️⃣ FUNCTION, PROCEDURE, TRIGGER
-- =========================================================

-- FUNCTION: calculate duration between two dates
DELIMITER //
CREATE FUNCTION calculate_duration(start_date DATE, end_date DATE)
RETURNS INT
DETERMINISTIC
BEGIN
    RETURN DATEDIFF(end_date, start_date);
END;
//
DELIMITER ;

-- PROCEDURE: assign equipment to unit
DELIMITER //
CREATE PROCEDURE assign_equipment_to_unit(IN equipName VARCHAR(100), IN uID INT)
BEGIN
    INSERT INTO Equipment (e_name, e_type, unit_id)
    VALUES (equipName, 'General', uID);
END;
//
DELIMITER ;

-- TRIGGER: auto insert maintenance record after equipment insertion
DELIMITER //
CREATE TRIGGER after_equipment_insert
AFTER INSERT ON Equipment
FOR EACH ROW
BEGIN
    INSERT INTO Maintenance_Record (equip_id, m_type, service_rec, assign_tech)
    VALUES (NEW.e_id, 'Initial Check', 'Pending', 'Auto-assigned');
END;
//
DELIMITER ;

-- =========================================================
-- 4️⃣ CREATE VIEW
-- =========================================================

CREATE VIEW Unit_Report AS
SELECT 
    U.U_name AS Unit_Name,
    U.Branch,
    COUNT(DISTINCT P.p_id) AS Personnel_Count,
    COUNT(DISTINCT E.e_id) AS Equipment_Count
FROM Unit U
LEFT JOIN Personnel P ON U.u_id = P.unit_id
LEFT JOIN Equipment E ON U.u_id = E.unit_id
GROUP BY U.U_name, U.Branch;

-- =========================================================
-- 5️⃣ SAMPLE QUERIES
-- =========================================================

-- 1. List all personnel with unit info
SELECT P.p_id, CONCAT(P.F_name, ' ', P.M_name, ' ', P.L_name) AS Full_Name, P.P_rank, U.U_name 
FROM Personnel P JOIN Unit U ON P.unit_id = U.u_id;

-- 2. Equipment details with unit
SELECT E.e_name, E.e_type, U.U_name FROM Equipment E JOIN Unit U ON E.unit_id = U.u_id;

-- 3. Count personnel per unit
SELECT U.U_name, COUNT(P.p_id) AS Total_Personnel FROM Unit U LEFT JOIN Personnel P ON U.u_id = P.unit_id GROUP BY U.U_name;

-- 4. View maintenance records
SELECT M.m_id, E.e_name, M.m_type, M.assign_tech FROM Maintenance_Record M JOIN Equipment E ON M.equip_id = E.e_id;

-- 5. Resources with derived duration
SELECT R.alloc_id, R.resource_name, calculate_duration(R.start_date, R.end_date) AS Duration FROM Resource R;


