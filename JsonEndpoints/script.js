const apiUrl = "http://localhost:3000/reg_data";

document.addEventListener("DOMContentLoaded", () => {
  fetchUsers();
});

const userForm = document.getElementById("userForm");
const userIdInput = document.getElementById("userId");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const submitBtn = document.getElementById("submitBtn");
const userTable = document.getElementById("userTable");

// ✅ READ: Fetch all users
async function fetchUsers() {
  const res = await fetch(apiUrl);
  const users = await res.json();
  renderUsers(users);
}

// Render data in table
function renderUsers(users) {
  userTable.innerHTML = "";
  users.forEach(user => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${user.id}</td>
      <td>${user.name}</td>
      <td>${user.email}</td>
      <td class="actions">
        <button onclick="editUser(${user.id})">Edit</button>
        <button onclick="deleteUser(${user.id})">Delete</button>
      </td>
    `;
    userTable.appendChild(row);
  });
}

// ✅ CREATE / UPDATE: Form submission
userForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const name = nameInput.value.trim();
  const email = emailInput.value.trim();

  if (userIdInput.value) {
    // Update existing user
    await fetch(`${apiUrl}/${userIdInput.value}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email })
    });
    submitBtn.textContent = "Add User";
  } else {
    // Add new user
    await fetch(apiUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email })
    });
  }

  userForm.reset();
  userIdInput.value = "";
  fetchUsers();
});

// ✅ UPDATE: Load user into form
async function editUser(id) {
  const res = await fetch(`${apiUrl}/${id}`);
  const user = await res.json();
  userIdInput.value = user.id;
  nameInput.value = user.name;
  emailInput.value = user.email;
  submitBtn.textContent = "Update User";
}

// ✅ DELETE: Remove user
async function deleteUser(id) {
  if (confirm("Are you sure you want to delete this user?")) {
    await fetch(`${apiUrl}/${id}`, { method: "DELETE" });
    fetchUsers();
  }
}