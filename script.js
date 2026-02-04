const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
	localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks() {
	taskList.innerHTML = "";

	tasks.forEach((task, index) => {
		const li = document.createElement("li");

		const span = document.createElement("span");
		span.textContent = task.text;
		if (task.completed) span.classList.add("completed");

		span.addEventListener("click", () => {
			tasks[index].completed = !tasks[index].completed;
			saveTasks();
			renderTasks();
		});

		const deleteBtn = document.createElement("button");
		deleteBtn.textContent = "X";

		deleteBtn.addEventListener("click", () => {
			tasks.splice(index, 1);
			saveTasks();
			renderTasks();
		});

		li.appendChild(span);
		li.appendChild(deleteBtn);
		taskList.appendChild(li);
	});
}

addTaskBtn.addEventListener("click", () => {
	const text = taskInput.value.trim();

	if (text === "") return;

	tasks.push({ text, completed: false });
	taskInput.value = "";

	saveTasks();
	renderTasks();
});

renderTasks();
