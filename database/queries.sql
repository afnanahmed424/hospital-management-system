USE HospitalDB;

SELECT * FROM Doctors;

SELECT * FROM Patients;

SELECT Patients.Name AS PatientName, Doctors.Name AS DoctorName
FROM Patients
JOIN Doctors ON Patients.DoctorID = Doctors.DoctorID;

SELECT * FROM Patients WHERE DoctorID = 1;

SELECT Patients.Name, RegularPatients.NextCheckup
FROM Patients
JOIN RegularPatients ON Patients.PatientID = RegularPatients.PatientID;

SELECT Patients.Name, NewPatients.Disease, NewPatients.VisitDate
FROM Patients
JOIN NewPatients ON Patients.PatientID = NewPatients.PatientID;

SELECT Doctors.Name, COUNT(Patients.PatientID) AS TotalPatients
FROM Doctors
LEFT JOIN Patients ON Doctors.DoctorID = Patients.DoctorID
GROUP BY Doctors.Name;

SELECT * FROM Patients WHERE Name LIKE '%Ali%';

SELECT Checkups.CheckupDate, Checkups.Remarks, Doctors.Name AS DoctorName
FROM Checkups
JOIN Doctors ON Checkups.DoctorID = Doctors.DoctorID
WHERE Checkups.PatientID = 101;

UPDATE Patients SET Phone = '0345-9998877' WHERE PatientID = 101;

DELETE FROM Checkups WHERE CheckupID = 4;
