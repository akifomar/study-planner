const defaultTasks = [
  { id: "networking", text: "Review one networking concept", done: false },
  { id: "python", text: "Practice one Python exercise", done: false },
  { id: "project", text: "Move one project forward", done: false }
];

const storageKey = "study-sprint-tasks-v1";
const taskList = document.querySelector("#task-list");
const form = document.querySelector("#task-form");
const input = document.querySelector("#task-input");
const progressLabel = document.querySelector("#progress-label");
const progressBar = document.querySelector("#progress-bar");
const timerStatus = document.querySelector("#timer-status");

let tasks = readTasks();

function readTasks() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    return Array.isArray(saved) ? saved : [...defaultTasks];
  } catch {
    return [...defaultTasks];
  }
}

function saveTasks() {
  localStorage.setItem(storageKey, JSON.stringify(tasks));
}

function renderTasks() {
  taskList.innerHTML = "";
  tasks.forEach((task) => {
    const item = document.createElement("li");
    item.className = "task-item";
    item.innerHTML = `
      <input id="task-${task.id}" type="checkbox" ${task.done ? "checked" : ""}>
      <label class="task-check" for="task-${task.id}" aria-label="Mark ${task.text} complete">✓</label>
      <span class="task-text">${escapeHtml(task.text)}</span>
    `;
    item.querySelector("input").addEventListener("change", (event) => {
      task.done = event.target.checked;
      saveTasks();
      updateProgress();
    });
    taskList.appendChild(item);
  });
  updateProgress();
}

function updateProgress() {
  const completed = tasks.filter((task) => task.done).length;
  const total = tasks.length;
  progressLabel.textContent = `${completed} of ${total} complete`;
  progressBar.style.width = total ? `${(completed / total) * 100}%` : "0%";
}

function escapeHtml(text) {
  return text.replace(/[&<>'"]/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;"
  })[character]);
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = input.value.trim();
  if (!text) return;
  tasks.push({ id: `task-${Date.now()}`, text, done: false });
  saveTasks();
  input.value = "";
  renderTasks();
  input.focus();
});

document.querySelector("#start-button").addEventListener("click", () => {
  timerStatus.textContent = "Block started — stay with one thing.";
});

document.querySelector("#reset-button").addEventListener("click", () => {
  tasks = [...defaultTasks];
  saveTasks();
  renderTasks();
  timerStatus.textContent = "Sample tasks restored.";
});

renderTasks();
