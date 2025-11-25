const welcomeBox = document.getElementById("welcomeBox");
const okBtn = document.getElementById("okBtn");
const planner = document.querySelector(".planner-container");

const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const list = document.getElementById("taskList");

// Pop-upni ko'rsatish va planner yashirin
planner.style.display = "none";

// OK tugmasi bosilganda pop-up yopiladi va planner ochiladi
okBtn.addEventListener("click", () => {
  welcomeBox.style.display = "none";
  planner.style.display = "block";
});

// LocalStorage'dan vazifalarni o'qish
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
tasks.forEach(task => addTaskToDOM(task));

// Qo'shish tugmasi
addBtn.addEventListener("click", () => {
  const text = input.value.trim();
  if (text === "") return;

  tasks.push(text);
  localStorage.setItem("tasks", JSON.stringify(tasks));

  addTaskToDOM(text);
  input.value = "";
});

// DOM ga vazifani qo'shish
function addTaskToDOM(text) {
  const li = document.createElement("li");
  li.innerHTML = `${text} <span class="delete">x</span>`;
  list.appendChild(li);

  li.querySelector(".delete").addEventListener("click", () => {
    li.remove();
    tasks = tasks.filter(t => t !== text);
    localStorage.setItem("tasks", JSON.stringify(tasks));
  });
}

// Enter bilan qo'shish
input.addEventListener("keypress", (e) => {
  if (e.key === "Enter") addBtn.click();
});
