const form = document.getElementById("studentForm");
const studentList = document.getElementById("studentList");

let students = JSON.parse(localStorage.getItem("students")) || [];
let editIndex = null;

// Load saved students on page load
function displayStudents() {
  studentList.innerHTML = "";

  students.forEach((student, index) => {
    const row = document.createElement("tr");

    row.innerHTML = `
      <td>${student.name}</td>
      <td>${student.id}</td>
      <td>${student.email}</td>
      <td>
        <button class="edit">Edit</button>
        <button class="delete">Delete</button>
      </td>
    `;

    row.querySelector(".edit").addEventListener("click", () => editStudent(index));
    row.querySelector(".delete").addEventListener("click", () => deleteStudent(index));

    studentList.appendChild(row);
  });
}

// Add or Update student
form.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const id = document.getElementById("id").value;
  const email = document.getElementById("email").value;

  if (editIndex === null) {
    students.push({ name, id, email });
  } else {
    students[editIndex] = { name, id, email };
    editIndex = null;
  }

  localStorage.setItem("students", JSON.stringify(students));
  form.reset();
  displayStudents();
});

// Edit student
function editStudent(index) {
  const student = students[index];
  document.getElementById("name").value = student.name;
  document.getElementById("id").value = student.id;
  document.getElementById("email").value = student.email;
  editIndex = index;
}

// Delete student
function deleteStudent(index) {
  students.splice(index, 1);
  localStorage.setItem("students", JSON.stringify(students));
  displayStudents();
}

// Initial load
displayStudents();
