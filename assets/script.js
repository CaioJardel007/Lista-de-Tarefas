const inputTask = document.querySelector("#taskInput");
const form = document.querySelector("#taskForm");
const taskList = document.querySelector("#taskList");
const emptyState = document.querySelector("#emptyState");

let tasks = [];

function renderTasks() {
  taskList.innerHTML = "";

  if (tasks.length === 0) {
    emptyState.style.display = "block";
    return;
  } else {
    emptyState.style.display = "none";
  }

  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.className = "task-item";

    const content = document.createElement("div");
    content.className = "task-content";

    const p = document.createElement("p");
    p.className = `task-text ${task.done ? "done" : ""}`;
    p.textContent = task.text;

    content.appendChild(p);

    const actions = document.createElement("div");
    actions.className = "task-actions";

    const completeButton = document.createElement("button");
    completeButton.type = "button";
    completeButton.textContent = task.done ? "Desmarcar" : "Concluir";
    completeButton.addEventListener("click", () => toggleTask(index));

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.textContent = "Deletar";
    deleteButton.addEventListener("click", () => deleteTask(index));

    actions.appendChild(completeButton);
    actions.appendChild(deleteButton);
    li.appendChild(content);
    li.appendChild(actions);

    taskList.appendChild(li);
  });
}

function addTask(text) {
  const trimmedText = text.trim();

  if (trimmedText === "") {
    return;
  }

  tasks.push({
    text: trimmedText,
    done: false,
  });

  renderTasks();
}

function toggleTask(index) {
  tasks[index].done = !tasks[index].done;
  renderTasks();
}

function deleteTask(index) {
  tasks.splice(index, 1);
  renderTasks();
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  addTask(inputTask.value);
  inputTask.value = "";
  inputTask.focus();
});
