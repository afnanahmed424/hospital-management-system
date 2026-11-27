CREATE DATABASE HospitalDB;
USE HospitalDB;

CREATE TABLE Doctors (
    DoctorID INT PRIMARY KEY,
    Name VARCHAR(50) NOT NULL,
    Specialization VARCHAR(50) NOT NULL,
    Phone VARCHAR(20) NOT NULL
);

CREATE TABLE Patients (
    PatientID INT PRIMARY KEY,
    Name VARCHAR(50) NOT NULL,
    Age INT NOT NULL CHECK (Age BETWEEN 1 AND 120),
    Gender VARCHAR(10) NOT NULL CHECK (Gender IN ('Male', 'Female')),
    Phone VARCHAR(20) NOT NULL,
    PatientType VARCHAR(10) NOT NULL CHECK (PatientType IN ('Regular', 'New')),
    DoctorID INT NOT NULL FOREIGN KEY REFERENCES Doctors(DoctorID)
);

CREATE TABLE RegularPatients (
    PatientID INT PRIMARY KEY FOREIGN KEY REFERENCES Patients(PatientID),
    LastCheckup DATE,
    NextCheckup DATE
);

CREATE TABLE NewPatients (
    PatientID INT PRIMARY KEY FOREIGN KEY REFERENCES Patients(PatientID),
    VisitDate DATE,
    Disease VARCHAR(100)
);

CREATE TABLE Checkups (
    CheckupID INT PRIMARY KEY,
    PatientID INT FOREIGN KEY REFERENCES Patients(PatientID),
    DoctorID INT FOREIGN KEY REFERENCES Doctors(DoctorID),
    CheckupDate DATE,
    Remarks VARCHAR(200)
);

INSERT INTO Doctors VALUES (1, 'Dr. Ahmed Khan', 'Cardiologist', '0300-1234567');
INSERT INTO Doctors VALUES (2, 'Dr. Sara Malik', 'Physician', '0321-7654321');
INSERT INTO Doctors VALUES (3, 'Dr. Usman Tariq', 'Orthopedic', '0333-5556677');

INSERT INTO Patients VALUES (101, 'Ali Raza', 45, 'Male', '0345-1112233', 'Regular', 1);
INSERT INTO Patients VALUES (102, 'Fatima Noor', 30, 'Female', '0312-4445566', 'New', 2);
INSERT INTO Patients VALUES (103, 'Hassan Javed', 60, 'Male', '0301-7778899', 'Regular', 1);
INSERT INTO Patients VALUES (104, 'Ayesha Bibi', 25, 'Female', '0322-9990011', 'New', 3);
INSERT INTO Patients VALUES (105, 'Bilal Ahmed', 38, 'Male', '0334-2223344', 'Regular', 2);

INSERT INTO RegularPatients VALUES (101, '2024-03-10', '2024-04-10');
INSERT INTO RegularPatients VALUES (103, '2024-03-15', '2024-04-15');
INSERT INTO RegularPatients VALUES (105, '2024-03-20', '2024-04-20');

INSERT INTO NewPatients VALUES (102, '2024-04-02', 'Fever');
INSERT INTO NewPatients VALUES (104, '2024-04-05', 'Fracture');

INSERT INTO Checkups VALUES (1, 101, 1, '2024-03-10', 'BP normal, continue medicine');
INSERT INTO Checkups VALUES (2, 103, 1, '2024-03-15', 'Sugar level high');
INSERT INTO Checkups VALUES (3, 105, 2, '2024-03-20', 'All reports clear');
INSERT INTO Checkups VALUES (4, 102, 2, '2024-04-02', 'Medicine given for 3 days');
