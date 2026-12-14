// ---------- Data ----------
// Students are stored in memory (no database needed for this activity).
// Each student holds their own list of enrollments, which is how the two
// components are connected: the Student ID links a student to their subjects.
const students = [];

// ---------- Page elements ----------
const studentForm = document.getElementById("student-form");
const recordsContainer = document.getElementById("records");

// Every field that must be filled in, with the message shown when it is empty.
const requiredFields = [
  { id: "student-id", message: "Enter the student ID." },
  { id: "full-name", message: "Enter the student's full name." },
  { id: "course", message: "Enter the course." },
  { id: "year-level", message: "Select a year level." },
  { id: "subject-name", message: "Enter the subject name." },
  { id: "enrollment-status", message: "Select an enrollment status." }
];

// ---------- Validation ----------

// Shows or clears the error message under one field.
function setFieldError(fieldId, message) {
  const field = document.getElementById(fieldId);
  document.getElementById(`${fieldId}-error`).textContent = message;
  field.parentElement.classList.toggle("invalid", message !== "");
}

// Checks all required fields. Returns true only when every field has a value.
function validateForm() {
  let isValid = true;

  requiredFields.forEach(({ id, message }) => {
    const isEmpty = document.getElementById(id).value.trim() === "";
    setFieldError(id, isEmpty ? message : "");
    if (isEmpty) {
      isValid = false;
    }
  });

  return isValid;
}

// ---------- Data handling ----------

// Reads the form values into one object.
function getFormData() {
  const readValue = (id) => document.getElementById(id).value.trim();

  return {
    studentId: readValue("student-id"),
    fullName: readValue("full-name"),
    course: readValue("course"),
    yearLevel: readValue("year-level"),
    subjectName: readValue("subject-name"),
    enrollmentStatus: readValue("enrollment-status")
  };
}

// Saves the data: a new Student ID creates a student,
// an existing Student ID adds another subject to that student.
function saveStudentRecord(data) {
  const enrollment = {
    subjectName: data.subjectName,
    status: data.enrollmentStatus
  };

  const existingStudent = students.find(
    (student) => student.studentId === data.studentId
  );

  if (existingStudent) {
    // Keep the latest student details and attach the new enrollment.
    existingStudent.fullName = data.fullName;
    existingStudent.course = data.course;
    existingStudent.yearLevel = data.yearLevel;
    existingStudent.enrollments.push(enrollment);
  } else {
    students.push({
      studentId: data.studentId,
      fullName: data.fullName,
      course: data.course,
      yearLevel: data.yearLevel,
      enrollments: [enrollment]
    });
  }
}

// ---------- Display ----------

// Creates a small element with text (textContent keeps user input safe).
function createElement(tagName, text, className) {
  const element = document.createElement(tagName);
  element.textContent = text;
  if (className) {
    element.className = className;
  }
  return element;
}

// Builds the student information part of one record.
function buildStudentInfo(student) {
  const details = [
    ["Student ID", student.studentId],
    ["Full Name", student.fullName],
    ["Course", student.course],
    ["Year Level", student.yearLevel]
  ];

  const list = document.createElement("dl");
  details.forEach(([label, value]) => {
    list.appendChild(createElement("dt", label));
    list.appendChild(createElement("dd", value));
  });
  return list;
}

// Builds one subject row with its status badge.
function buildEnrollmentRow(enrollment) {
  const row = document.createElement("div");
  row.className = "subject-row";
  row.appendChild(createElement("span", enrollment.subjectName));
  row.appendChild(
    createElement("span", enrollment.status, `status ${enrollment.status.toLowerCase()}`)
  );
  return row;
}

// Draws every student with their enrollments in one card.
function renderRecords() {
  recordsContainer.innerHTML = "";

  students.forEach((student) => {
    const record = document.createElement("article");
    record.className = "record";

    record.appendChild(createElement("h3", "Student Information"));
    record.appendChild(buildStudentInfo(student));

    record.appendChild(createElement("h3", "Enrollment Information"));
    student.enrollments.forEach((enrollment) => {
      record.appendChild(buildEnrollmentRow(enrollment));
    });

    recordsContainer.appendChild(record);
  });
}

// ---------- Events ----------

// Runs when the form is submitted: validate, save, show, then reset.
function handleFormSubmit(event) {
  event.preventDefault();

  if (!validateForm()) {
    return;
  }

  saveStudentRecord(getFormData());
  renderRecords();
  studentForm.reset();
}

studentForm.addEventListener("submit", handleFormSubmit);
