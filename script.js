const taskInput = document.querySelector(".taskInput");
const taskList = document.querySelector(".taskList");
const newTaskBtn = document.querySelector(".newTaskBtn");

function newTask() {
  if (taskInput.value === "") {
    return;
  }
  const task = document.createElement("li");
  task.classList.add("taskItem");
  task.innerHTML = `
    <input type = "checkbox"  class = "taskCheckbox">
    <label>${taskInput.value}</label>
    <button class = "deleteBtn">🗑️</button>
  `;

  const deleteBtn = task.querySelector(".deleteBtn");
  const taskCheckbox = task.querySelector(".taskCheckbox");

  deleteBtn.addEventListener("click", function () {
    task.remove();
  });

  taskCheckbox.addEventListener("change", function () {
    if (taskCheckbox.checked) {
      task.style.textDecoration = "line-through";
      task.style.color = "#999";
      taskList.append(task);
    } else {
      task.style.textDecoration = "none";
      task.style.color = "";
      taskList.prepend(task);
    }
  });

  taskList.append(task);
  taskInput.value = "";
}

taskInput.addEventListener("keyup", function (e) {
  if (e.key === "Enter") {
    newTask();
  }
});

newTaskBtn.addEventListener("click", newTask);
