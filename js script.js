const todoInput = document.getElementById("todo-input");
const dateInput = document.getElementById("date-input");
const addBtn = document.getElementById("add-btn");
const filterBtn = document.getElementById("filter-btn");
const deleteAllBtn = document.getElementById("delete-all-btn");
const todoList = document.getElementById("todo-list");

let todos = JSON.parse(localStorage.getItem("todos")) || [];

function saveTodos() {
    localStorage.setItem("todos", JSON.stringify(todos));
}

function renderTodos(filterDate = null) {
    todoList.innerHTML = "";

    let filteredTodos = todos;
    if (filterDate) {
        filteredTodos = todos.filter(todo => todo.date === filterDate);
    }

    if (filteredTodos.length === 0) {
        todoList.innerHTML = `<tr><td colspan="4" class="empty">No task found</td></tr>`;
        return;
    }

    filteredTodos.forEach((todo, index) => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${todo.text}</td>
            <td>${todo.date}</td>
            <td>${todo.completed ? "✅ Done" : "⌛ Pending"}</td>
            <td>
                <button onclick="toggleStatus(${index})">Toggle</button>
                <button onclick="deleteTodo(${index})">Delete</button>
            </td>
        `;
        todoList.appendChild(row);
    });
}

function addTodo() {
    const text = todoInput.value.trim();
    const date = dateInput.value;

    if (!text || !date) {
        alert("Please enter task and due date!");
        return;
    }

    todos.push({ text, date, completed: false });
    saveTodos();
    renderTodos();
    todoInput.value = "";
    dateInput.value = "";
}

function deleteTodo(index) {
    todos.splice(index, 1);
    saveTodos();
    renderTodos();
}

function toggleStatus(index) {
    todos[index].completed = !todos[index].completed;
    saveTodos();
    renderTodos();
}

addBtn.addEventListener("click", addTodo);

filterBtn.addEventListener("click", () => {
    const filterDate = dateInput.value;
    if (!filterDate) {
        alert("Select a date to filter!");
        return;
    }
    renderTodos(filterDate);
});

deleteAllBtn.addEventListener("click", () => {
    if (confirm("Are you sure to delete all tasks?")) {
        todos = [];
        saveTodos();
        renderTodos();
    }
});

renderTodos();
