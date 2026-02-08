/* ===== BÀI 1: CAROUSEL ===== */
const slides = document.querySelector(".slides");
const imgs = document.querySelectorAll(".slides img");
let index = 0;

function showSlide(i) {
  index = (i + imgs.length) % imgs.length;
  slides.style.transform = `translateX(${-index * 100}%)`;
}

document.querySelector(".next")?.addEventListener("click", () => showSlide(index + 1));
document.querySelector(".prev")?.addEventListener("click", () => showSlide(index - 1));
setInterval(() => showSlide(index + 1), 3000);

/* ===== BÀI 2: TODO ===== */
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function renderTasks() {
  const list = document.getElementById("todoList");
  if (!list) return;
  list.innerHTML = "";
  tasks.forEach((t, i) => {
    list.innerHTML += `
      <div>${t}</div>
      <button onclick="editTask(${i})">Sửa</button>
      <button onclick="deleteTask(${i})">Xóa</button>
    `;
  });
}

function addTask() {
  const input = document.getElementById("taskInput");
  if (!input.value.trim()) return;
  tasks.push(input.value);
  input.value = "";
  localStorage.setItem("tasks", JSON.stringify(tasks));
  renderTasks();
}

function deleteTask(i) {
  tasks.splice(i, 1);
  localStorage.setItem("tasks", JSON.stringify(tasks));
  renderTasks();
}

function editTask(i) {
  const t = prompt("Sửa công việc:", tasks[i]);
  if (t) {
    tasks[i] = t;
    localStorage.setItem("tasks", JSON.stringify(tasks));
    renderTasks();
  }
}
renderTasks();

/* ===== BÀI 3: GAME ===== */
const target = Math.floor(Math.random() * 100) + 1;
let count = 0;

function checkNumber() {
  const num = Number(document.getElementById("guess").value);
  const msg = document.getElementById("message");
  const fw = document.getElementById("firework");
  count++;

  if (num < 1 || num > 100 || isNaN(num)) {
    msg.textContent = "Nhập số hợp lệ!";
    return;
  }

  if (num < target) msg.textContent = "Quá thấp!";
  else if (num > target) msg.textContent = "Quá cao!";
  else {
    msg.textContent = "🎉 ĐÚNG RỒI!";
    fw.style.display = "block";
  }

  document.getElementById("count").textContent = "Số lần thử: " + count;
}
