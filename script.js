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

function doctorName(id) {
    for (var i = 0; i < doctors.length; i++) {
        if (doctors[i].id == id) {
            return doctors[i].name;
        }
    }
    return "-";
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
        html += "<tr><td>" + doctors[i].id + "</td><td>" + doctors[i].name + "</td><td>" +
            doctors[i].spec + "</td><td>" + doctors[i].phone + "</td><td>" + count + "</td></tr>";
    }
    document.getElementById("doctorTable").innerHTML = html;
}

function showPatients() {
    var html = "";
    for (var i = 0; i < patients.length; i++) {
        html += "<tr><td>" + patients[i].id + "</td><td>" + patients[i].name + "</td><td>" +
            patients[i].age + "</td><td>" + patients[i].gender + "</td><td>" + patients[i].type +
            "</td><td>" + doctorName(patients[i].doctorId) + "</td></tr>";
    }
    document.getElementById("patientTable").innerHTML = html;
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
}

function fillDoctorList() {
    var html = "";
    for (var i = 0; i < doctors.length; i++) {
        html += "<option value='" + doctors[i].id + "'>" + doctors[i].name + "</option>";
    }
    document.getElementById("pDoctor").innerHTML = html;
}

function refresh() {
    showDoctors();
    showPatients();
    showCounts();
}

var form = document.getElementById("patientForm");
form.addEventListener("submit", function (e) {
    e.preventDefault();
    var newId = 101 + patients.length;
    var p = {
        id: newId,
        name: document.getElementById("pName").value,
        age: document.getElementById("pAge").value,
        gender: document.getElementById("pGender").value,
        phone: document.getElementById("pPhone").value,
        type: document.getElementById("pType").value,
        doctorId: document.getElementById("pDoctor").value
    };
    patients.push(p);
    refresh();
    form.reset();
    alert("Patient added successfully");
});

fillDoctorList();
refresh();
