# Hospital Management System

A hospital database system made for my Database Systems semester project. It stores records of doctors and patients, where every patient is assigned to a doctor. Patients are of two types: regular patients who come for checkups and new patients.

## Tables

The database is made in Microsoft SQL Server. It has 5 tables:

- `Doctors` - doctor records (id, name, specialization, phone)
- `Patients` - patient records, every patient has an assigned doctor
- `RegularPatients` - last and next checkup dates of regular patients
- `NewPatients` - visit date and disease of new patients
- `Checkups` - checkup history of patients

`RegularPatients` and `NewPatients` are specializations of `Patients`, which is shown in the EERD.

ERD:

![ERD](erd.png)

EERD:

![EERD](eerd.png)

## In this repo

- `database/schema.sql` - creates the database, tables and sample data
- `database/queries.sql` - queries used in the project (joins, group by, search, update, delete)
- `index.html`, `style.css`, `script.js` - front-end interface made with HTML, CSS and JavaScript: an admin panel with hospital counts and recent checkups, a separate profile page for every doctor and every patient, patient search, and forms to add doctors, patients and checkups

## To try it

1. Open `database/schema.sql` in SQL Server Management Studio and execute it
2. Run the queries from `database/queries.sql`
3. Open `index.html` in a browser to see the front-end

My Database Systems semester project from Spring 2024, rebuilt and documented here for my portfolio.
