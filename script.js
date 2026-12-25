let students = JSON.parse(localStorage.getItem("students")) || [];

const form = document.getElementById("studentForm");
const list = document.getElementById("studentList");
const search = document.getElementById("search");

function save() {
  localStorage.setItem("students", JSON.stringify(students));
}

function render(data = students) {
  list.innerHTML = data.length === 0 ? "<p style='text-align:center;color:gray'>No students found</p>" : "";
  data.forEach((student) => {
    const index = students.indexOf(student);
    list.innerHTML += `
      <div class="student">
        <div>
          <h3>${student.name}</h3>
          <p>${student.email}</p>
          <p>Class: ${student.className}</p>
        </div>
        <button class="delete-btn" onclick="deleteStudent(${index})">Delete</button>
      </div>`;
  });
}

form.addEventListener("submit", function(e) {
  e.preventDefault();
  students.push({
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
    className: document.getElementById("className").value
  });
  save(); render(); form.reset();
});

function deleteStudent(index) {
  students.splice(index, 1);
  save(); render();
}

search.addEventListener("input", function() {
  const value = search.value.toLowerCase();
  const filtered = students.filter(s => s.name.toLowerCase().includes(value));
  render(filtered);
});

render();