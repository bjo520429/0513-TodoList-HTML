const taskTitle = document.querySelector("h3");
// const taskList = document.querySelector(".taskList");

async function initData() {
  try {
    const res = await fetch("./data.json");
    const data = await res.json();
    const jsonObj = data;
    taskTitle.textContent = jsonObj.title;
    jsonObj.items.forEach((i) => {
      const task = document.createElement("li");
      task.classList.add("taskItem");

      console.log(i.isDone);

      if (i.isDone === "true") {
        task.innerHTML = `
        <input type = "checkbox" class = "taskCheckbox" checked>
        <label>${i.content}</label>
        <button class = "deleteBtn">🗑️</button>
      `;
      } else {
        task.innerHTML = `
        <input type = "checkbox" class = "taskCheckbox" >
        <label>${i.content}</label>
        <button class = "deleteBtn">🗑️</button>
      `;
      }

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
    });
  } catch (error) {
    console.error("抓取失敗", error);
  }
}
initData();
