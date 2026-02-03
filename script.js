import { getUsers, postUser, updateUser, deleteUser } from "./method.js";

const tableBody = document.getElementById("userTable");
const form = document.getElementById("userForm");

const idInput = document.getElementById("userId");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const jobInput = document.getElementById("job");
const departmentInput = document.getElementById("department");
const submitBtn = document.getElementById("submitBtn");

let users = [];

/* ===== LOAD USERS ===== */
const loadUsers = async () => {
  users = await getUsers();
  renderTable();
};

/* ===== RENDER TABLE ===== */
const renderTable = () => {
  tableBody.innerHTML = "";

  users.forEach(({ id, name, email, job, department }) => {
    const row = document.createElement("tr");

    row.innerHTML = `
      <td>${id}</td>
      <td>${name}</td>
      <td>${email}</td>
      <td>${job}</td>
      <td>${department}</td>
      <td>
        <button data-action="edit" data-id="${id}">Edit</button>
        <button data-action="delete" data-id="${id}">Delete</button>
      </td>
    `;

    tableBody.appendChild(row);
  });
};

loadUsers();

/* ===== RESET FORM ===== */
const resetForm = () => {
  form.reset();
  idInput.value = "";
  submitBtn.textContent = "Add User";
};

/* ===== FORM SUBMIT ===== */
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const user = {
    name: nameInput.value,
    email: emailInput.value,
    job: jobInput.value,
    department: departmentInput.value,
  };

  const id = idInput.value;

  if (id) {
    // Edit mode
    await updateUser(id, user);
    alert("User updated successfully");
  } else {
    // Add mode
    await postUser(user);
    alert("User added successfully");
  }

  resetForm();
  loadUsers();
});

/* ===== TABLE CLICK (EDIT / DELETE) ===== */
tableBody.addEventListener("click", async (e) => {
  const action = e.target.dataset.action;
  const id = e.target.dataset.id;

  if (!action || !id) return;

  if (action === "edit") {
    const user = users.find((u) => u.id == id);

    idInput.value = user.id;
    nameInput.value = user.name;
    emailInput.value = user.email;
    jobInput.value = user.job;
    departmentInput.value = user.department;

    submitBtn.textContent = "Update User";
  }

  if (action === "delete") {
    if (!confirm("Delete this user?")) return;

    await deleteUser(id);
    resetForm();
    loadUsers();
  }
});
