// Theme button
const button = document.getElementById("themeButton");

button.addEventListener("click", function () {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        button.textContent = "Light mode";
    } else {
        button.textContent = "Dark mode";
    }
});

// Crochet tracker
const input = document.getElementById("projectInput");
const addButton = document.getElementById("addButton");
const list = document.getElementById("projectList");

const projects = JSON.parse(localStorage.getItem("projects")) || [];

function showProject(name) {
    const item = document.createElement("li");
    item.textContent = name + " ";

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";

    deleteButton.addEventListener("click", function () {
        const position = Array.from(list.children).indexOf(item);
        projects.splice(position, 1);
        localStorage.setItem("projects", JSON.stringify(projects));
        item.remove();
    });

    item.appendChild(deleteButton);
    list.appendChild(item);
}

projects.forEach(showProject);

addButton.addEventListener("click", function () {
    const name = input.value.trim();

    if (name === "") {
        alert("Please type a project name first!");
        return;
    }

    showProject(name);
    projects.push(name);
    localStorage.setItem("projects", JSON.stringify(projects));
    input.value = "";
});