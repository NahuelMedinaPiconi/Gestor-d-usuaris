let tasks = [];
let category = 0;

function changeCategory(id) {
	category = id;
	showCategory();
}

function deleteCategory() {
	const tasksPlace = document.getElementById("tasksPlace");
	tasksPlace.innerHTML = "";
	for (let i = tasks.length - 1; i >= 0; i--) {
		if (tasks[i].category == category) {
			tasks.splice(i, 1);
		}
	}
}

function makeTask(text,category) {
	return {
		text: text,
		done: false,
		category: category
	}
}

function showCategory() {

	const tasksPlace = document.getElementById("tasksPlace");
	tasksPlace.innerHTML = "";

	for (let i = 0; i < tasks.length; i++) {
		if (tasks[i].category == category) {

			text = tasks[i].text

			const article = document.createElement("article");
			const div = document.createElement("div");
			const button = document.createElement("button");
			const input = document.createElement("input");
			const p = document.createElement("p");
			const img = document.createElement("img")

			input.type = "checkbox";
			input.classList.add("check-button");
			p.classList.add("task-name");
			p.textContent = tasks[i].text
			div.classList.add("basic-task", "flex", "flex-align-center");
			img.src = "storage/delete.png";
			button.classList.add("delete-button");
			article.classList.add("flex");

			button.addEventListener("click", function() {
				article.remove();
				tasks.splice(tasks.findIndex(u => u.nombre === text), 1);
			})

			input.addEventListener("click", function() {
				if (this.checked) {
					p.style.textDecoration = "line-through";
					div.classList.add("done-task");
					button.classList.add("done-delete-button");
					tasks[i].done = true;
				} else {
					p.style.textDecoration = "none";
					div.classList.remove("done-task");
					button.classList.remove("done-delete-button");
					tasks[i].done = false;
				}
			})

			if (tasks[i].done) {
				p.style.textDecoration = "line-through";
				div.classList.add("done-task");
				button.classList.add("done-delete-button");
				input.checked = true;
			} else {
				p.style.textDecoration = "none";
				div.classList.remove("done-task");
				button.classList.remove("done-delete-button");
			}

			div.appendChild(input);
			div.appendChild(p);
			button.appendChild(img);
			article.appendChild(div);
			article.appendChild(button);
			tasksPlace.appendChild(article);
		}
	}
}

function deleteTask() {
	article.remove();
	tasks.splice(i, 1);
}

function addTask() {
	let input = document.getElementById("newTask").value;
	let isRepeated = false;

	if (input == "") {
		return;
	}

	for (let i = 0; i < tasks.length; i++) {
		if (input.toUpperCase() == tasks[i].text.toUpperCase() && tasks[i].category == category) {
			alert("Repeated task!");
			isRepeated = true;
			break;
		}
	}

	if (!isRepeated) {
		tasks.push(makeTask(input, category));
		showCategory();
	}
}