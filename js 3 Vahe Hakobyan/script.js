const form = document.querySelector("#taskForm");
const input = document.querySelector("#taskInput");
const list = document.querySelector("#taskList");
const emptyMessage = document.querySelector("#emptyMessage");

function updateEmptyMessage() {
    emptyMessage.hidden = list.children.length > 0;
}

function addTask(taskText) {

    const item = document.createElement("li");
    const checkbox = document.createElement("input");
    const label = document.createElement("span");
    const removeButton = document.createElement("button");

    checkbox.type = "checkbox";
    checkbox.setAttribute("aria-label", `Complete "${taskText}"`);

    label.textContent = taskText;

    removeButton.type = "button";
    removeButton.className = "remove-button";
    removeButton.textContent = "Delete";

    checkbox.addEventListener("change", () => {
        item.classList.toggle("completed", checkbox.checked);
    });

    removeButton.addEventListener("click", () => {
        item.remove();
        updateEmptyMessage();
    });

    item.append(checkbox, label, removeButton);
    list.append(item);

    updateEmptyMessage();
}

form.addEventListener("submit", (event) => {

    event.preventDefault();

    const taskText = input.value.trim();

    if (!taskText) {
        input.focus();
        return;
    }

    addTask(taskText);

    form.reset();
    input.focus();
});

updateEmptyMessage();