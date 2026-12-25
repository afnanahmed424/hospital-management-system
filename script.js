var doctors = [
    { id: 1, name: "Dr. Ahmed Khan", spec: "Cardiologist", phone: "0300-1234567" },
    { id: 2, name: "Dr. Sara Malik", spec: "Physician", phone: "0321-7654321" },
    { id: 3, name: "Dr. Usman Tariq", spec: "Orthopedic", phone: "0333-5556677" }
];

var patients = [
    { id: 101, name: "Ali Raza", age: 45, gender: "Male", phone: "0345-1112233", type: "Regular", doctorId: 1 },
    { id: 102, name: "Fatima Noor", age: 30, gender: "Female", phone: "0312-4445566", type: "New", doctorId: 2 },
    { id: 103, name: "Hassan Javed", age: 60, gender: "Male", phone: "0301-7778899", type: "Regular", doctorId: 1 },
    { id: 104, name: "Ayesha Bibi", age: 25, gender: "Female", phone: "0322-9990011", type: "New", doctorId: 3 },
    { id: 105, name: "Bilal Ahmed", age: 38, gender: "Male", phone: "0334-2223344", type: "Regular", doctorId: 2 }
];

var regularPatients = [
    { patientId: 101, last: "2024-03-10", next: "2024-04-10" },
    { patientId: 103, last: "2024-03-15", next: "2024-04-15" },
    { patientId: 105, last: "2024-03-20", next: "2024-04-20" }
];

var newPatients = [
    { patientId: 102, visit: "2024-04-02", disease: "Fever" },
    { patientId: 104, visit: "2024-04-05", disease: "Fracture" }
];

var checkups = [
    { id: 1, patientId: 101, doctorId: 1, date: "2024-03-10", remarks: "BP normal, continue medicine" },
    { id: 2, patientId: 103, doctorId: 1, date: "2024-03-15", remarks: "Sugar level high" },
    { id: 3, patientId: 105, doctorId: 2, date: "2024-03-20", remarks: "All reports clear" },
    { id: 4, patientId: 102, doctorId: 2, date: "2024-04-02", remarks: "Medicine given for 3 days" }
];

function esc(text) {
    return String(text).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function showPage(page) {
    var pages = ["admin", "doctors", "patients", "checkups", "doctorProfile", "patientProfile"];
    for (var i = 0; i < pages.length; i++) {
        document.getElementById(pages[i]).style.display = "none";
    }
    document.getElementById(page).style.display = "block";
}

function doctorName(id) {
    for (var i = 0; i < doctors.length; i++) {
        if (doctors[i].id == id) {
            return esc(doctors[i].name);
        }
    }
    return "-";
}

function patientName(id) {
    for (var i = 0; i < patients.length; i++) {
        if (patients[i].id == id) {
            return esc(patients[i].name);
        }
    }
    return "-";
}

function showCounts() {
    var regular = 0;
    var fresh = 0;
    for (var i = 0; i < patients.length; i++) {
        if (patients[i].type == "Regular") {
            regular++;
        } else {
            fresh++;
        }
    }
    document.getElementById("totalDoctors").innerHTML = doctors.length;
    document.getElementById("totalPatients").innerHTML = patients.length;
    document.getElementById("regularPatients").innerHTML = regular;
    document.getElementById("newPatients").innerHTML = fresh;
    document.getElementById("totalCheckups").innerHTML = checkups.length;
}

function showRecent() {
    var html = "";
    var start = checkups.length - 4;
    if (start < 0) {
        start = 0;
    }
    for (var i = checkups.length - 1; i >= start; i--) {
        html += "<tr><td>" + esc(checkups[i].date) + "</td><td>" + patientName(checkups[i].patientId) +
            "</td><td>" + doctorName(checkups[i].doctorId) + "</td><td>" + esc(checkups[i].remarks) + "</td></tr>";
    }
    document.getElementById("recentTable").innerHTML = html;
}

function showDoctors() {
    var html = "";
    for (var i = 0; i < doctors.length; i++) {
        var count = 0;
        for (var j = 0; j < patients.length; j++) {
            if (patients[j].doctorId == doctors[i].id) {
                count++;
            }
        }
        html += "<tr><td>" + doctors[i].id + "</td><td>" + esc(doctors[i].name) + "</td><td>" +
            esc(doctors[i].spec) + "</td><td>" + esc(doctors[i].phone) + "</td><td>" + count +
            "</td><td><button onclick='openDoctor(" + doctors[i].id + ")'>View</button></td></tr>";
    }
    document.getElementById("doctorTable").innerHTML = html;
}

function openDoctor(id) {
    var doc = null;
    for (var i = 0; i < doctors.length; i++) {
        if (doctors[i].id == id) {
            doc = doctors[i];
        }
    }
    if (doc == null) {
        return;
    }
    var count = 0;
    var pHtml = "";
    for (var j = 0; j < patients.length; j++) {
        if (patients[j].doctorId == id) {
            count++;
            pHtml += "<tr><td>" + patients[j].id + "</td><td>" + esc(patients[j].name) + "</td><td>" +
                esc(patients[j].age) + "</td><td>" + esc(patients[j].type) +
                "</td><td><button onclick='openPatient(" + patients[j].id + ")'>View</button></td></tr>";
        }
    }
    if (count == 0) {
        pHtml = "<tr><td colspan='5'>No patients assigned yet</td></tr>";
    }
    document.getElementById("doctorInfo").innerHTML =
        "<b>Name:</b> " + esc(doc.name) + "<br><b>Specialization:</b> " + esc(doc.spec) +
        "<br><b>Phone:</b> " + esc(doc.phone) + "<br><b>Total Patients:</b> " + count;
    document.getElementById("doctorPatients").innerHTML = pHtml;

    var cHtml = "";
    var cCount = 0;
    for (var k = 0; k < checkups.length; k++) {
        if (checkups[k].doctorId == id) {
            cCount++;
            cHtml += "<tr><td>" + esc(checkups[k].date) + "</td><td>" + patientName(checkups[k].patientId) +
                "</td><td>" + esc(checkups[k].remarks) + "</td></tr>";
        }
    }
    if (cCount == 0) {
        cHtml = "<tr><td colspan='3'>No checkups yet</td></tr>";
    }
    document.getElementById("doctorCheckups").innerHTML = cHtml;
    showPage("doctorProfile");
}

function showPatients(list) {
    var html = "";
    for (var i = 0; i < list.length; i++) {
        html += "<tr><td>" + list[i].id + "</td><td>" + esc(list[i].name) + "</td><td>" +
            esc(list[i].age) + "</td><td>" + esc(list[i].gender) + "</td><td>" + esc(list[i].type) +
            "</td><td>" + doctorName(list[i].doctorId) +
            "</td><td><button onclick='openPatient(" + list[i].id + ")'>View</button></td></tr>";
    }
    if (list.length == 0) {
        html = "<tr><td colspan='7'>No patient found</td></tr>";
    }
    document.getElementById("patientTable").innerHTML = html;
}

function searchPatients() {
    var word = document.getElementById("searchBox").value.trim().toLowerCase();
    var found = [];
    for (var i = 0; i < patients.length; i++) {
        if (patients[i].name.toLowerCase().indexOf(word) != -1 ||
            patients[i].phone.indexOf(word) != -1) {
            found.push(patients[i]);
        }
    }
    showPatients(found);
}

function openPatient(id) {
    var pat = null;
    for (var i = 0; i < patients.length; i++) {
        if (patients[i].id == id) {
            pat = patients[i];
        }
    }
    if (pat == null) {
        return;
    }
    var info = "<b>Name:</b> " + esc(pat.name) + "<br><b>Age:</b> " + esc(pat.age) +
        "<br><b>Gender:</b> " + esc(pat.gender) + "<br><b>Phone:</b> " + esc(pat.phone) +
        "<br><b>Type:</b> " + esc(pat.type) + "<br><b>Doctor:</b> " + doctorName(pat.doctorId);
    if (pat.type == "Regular") {
        for (var j = 0; j < regularPatients.length; j++) {
            if (regularPatients[j].patientId == id) {
                info += "<br><b>Last Checkup:</b> " + esc(regularPatients[j].last) +
                    "<br><b>Next Checkup:</b> " + esc(regularPatients[j].next);
            }
        }
    } else {
        for (var k = 0; k < newPatients.length; k++) {
            if (newPatients[k].patientId == id) {
                info += "<br><b>Visit Date:</b> " + esc(newPatients[k].visit) +
                    "<br><b>Disease:</b> " + esc(newPatients[k].disease);
            }
        }
    }
    document.getElementById("patientInfo").innerHTML = info;

    var cHtml = "";
    var cCount = 0;
    for (var m = 0; m < checkups.length; m++) {
        if (checkups[m].patientId == id) {
            cCount++;
            cHtml += "<tr><td>" + esc(checkups[m].date) + "</td><td>" + doctorName(checkups[m].doctorId) +
                "</td><td>" + esc(checkups[m].remarks) + "</td></tr>";
        }
    }
    if (cCount == 0) {
        cHtml = "<tr><td colspan='3'>No checkups yet</td></tr>";
    }
    document.getElementById("patientCheckups").innerHTML = cHtml;
    showPage("patientProfile");
}

function showCheckups() {
    var html = "";
    for (var i = 0; i < checkups.length; i++) {
        html += "<tr><td>" + checkups[i].id + "</td><td>" + esc(checkups[i].date) + "</td><td>" +
            patientName(checkups[i].patientId) + "</td><td>" + doctorName(checkups[i].doctorId) +
            "</td><td>" + esc(checkups[i].remarks) + "</td></tr>";
    }
    document.getElementById("checkupTable").innerHTML = html;
}

function fillLists() {
    var dHtml = "";
    for (var i = 0; i < doctors.length; i++) {
        dHtml += "<option value='" + doctors[i].id + "'>" + esc(doctors[i].name) + "</option>";
    }
    document.getElementById("pDoctor").innerHTML = dHtml;
    document.getElementById("cDoctor").innerHTML = dHtml;

    var pHtml = "";
    for (var j = 0; j < patients.length; j++) {
        pHtml += "<option value='" + patients[j].id + "'>" + esc(patients[j].name) + "</option>";
    }
    document.getElementById("cPatient").innerHTML = pHtml;
}

function refresh() {
    showCounts();
    showRecent();
    showDoctors();
    showPatients(patients);
    showCheckups();
    fillLists();
}

var dForm = document.getElementById("doctorForm");
dForm.addEventListener("submit", function (e) {
    e.preventDefault();
    var d = {
        id: doctors.length + 1,
        name: document.getElementById("dName").value.trim(),
        spec: document.getElementById("dSpec").value.trim(),
        phone: document.getElementById("dPhone").value.trim()
    };
    if (!d.name || !d.spec || !d.phone) {
        alert("Please fill all doctor fields");
        return;
    }
    doctors.push(d);
    refresh();
    dForm.reset();
    alert("Doctor added successfully");
});

var pForm = document.getElementById("patientForm");
pForm.addEventListener("submit", function (e) {
    e.preventDefault();
    var age = Number(document.getElementById("pAge").value);
    if (isNaN(age) || age < 1 || age > 120) {
        alert("Please enter a valid age between 1 and 120");
        return;
    }
    var p = {
        id: 101 + patients.length,
        name: document.getElementById("pName").value.trim(),
        age: age,
        gender: document.getElementById("pGender").value,
        phone: document.getElementById("pPhone").value.trim(),
        type: document.getElementById("pType").value,
        doctorId: document.getElementById("pDoctor").value
    };
    if (!p.name || !p.phone) {
        alert("Please fill all patient fields");
        return;
    }
    patients.push(p);
    if (p.type == "Regular") {
        regularPatients.push({ patientId: p.id, last: "-", next: "-" });
    } else {
        var today = new Date().toISOString().slice(0, 10);
        newPatients.push({ patientId: p.id, visit: today, disease: "-" });
    }
    refresh();
    pForm.reset();
    alert("Patient added successfully");
});

var cForm = document.getElementById("checkupForm");
cForm.addEventListener("submit", function (e) {
    e.preventDefault();
    var date = document.getElementById("cDate").value;
    var remarks = document.getElementById("cRemarks").value.trim();
    if (!date || !remarks) {
        alert("Please fill all checkup fields");
        return;
    }
    var today = new Date().toISOString().slice(0, 10);
    if (date > today) {
        alert("Checkup date cannot be in the future");
        return;
    }
    var c = {
        id: checkups.length + 1,
        patientId: document.getElementById("cPatient").value,
        doctorId: document.getElementById("cDoctor").value,
        date: date,
        remarks: remarks
    };
    checkups.push(c);
    refresh();
    cForm.reset();
    alert("Checkup added successfully");
});

refresh();
