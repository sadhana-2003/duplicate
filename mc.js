const dateDisplay = document.getElementById("current-date");
const addBtn = document.getElementById("add-task");
const taskList = document.getElementById("task-list");

function updateDate() {
  const now = dayjs();
  dateDisplay.textContent = now.format("dddd, MMMM D, YYYY");
}

function loadTasks() {
  const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  taskList.innerHTML = "";
  tasks.forEach((task, index) => {
    const card = document.createElement("div");
    card.className = "task-card" + (task.done ? " done" : "");
    card.innerHTML = `
      <span class="task-time">${task.time}</span>
      <span>${task.desc}</span>
      <div class="task-actions">
        <button onclick="toggleDone(${index})"><i class="fa-solid fa-check"></i></button>
        <button onclick="deleteTask(${index})"><i class="fa-solid fa-trash"></i></button>
      </div>
    `;
    taskList.appendChild(card);
  });
}

function addTask() {
  const desc = document.getElementById("task-desc").value.trim();
  const time = document.getElementById("task-time").value;
  if (!desc || !time) return alert("Please enter both task and time");

  const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.push({ desc, time, done: false });
  localStorage.setItem("tasks", JSON.stringify(tasks));
  document.getElementById("task-desc").value = "";
  document.getElementById("task-time").value = "";
  loadTasks();
}

function deleteTask(index) {
  const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.splice(index, 1);
  localStorage.setItem("tasks", JSON.stringify(tasks));
  loadTasks();
}

function toggleDone(index) {
  const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks[index].done = !tasks[index].done;
  localStorage.setItem("tasks", JSON.stringify(tasks));
  loadTasks();
}

addBtn.addEventListener("click", addTask);
updateDate();
loadTasks();