
const API_URL = "http://localhost:3000";

// Get all todos
async function getTodos() {
    const response = await fetch(`${API_URL}/todos`);
    const todos = await response.json(); //This parses the JSON text back into a JavaScript array/object.

    const todoList = document.getElementById("todoList");

    todoList.innerHTML = "";

    todos.forEach(todo => {
        const div = document.createElement("div");

        div.className = "todo-item";

        div.innerHTML = `
            <h3>${todo.name}</h3>
            <p>${todo.desc}</p>

            <div class="actions">
                <button onclick="editTodo(${todo.todo_id})">
                    Edit
                </button>

                <button onclick="deleteTodo(${todo.todo_id})">
                    Delete
                </button>
            </div>
        `;

        todoList.appendChild(div);
    });
}

// Add todo
document.getElementById("todoForm")
.addEventListener("submit", async (e) => {

    e.preventDefault();

    const name = document.getElementById("todoName").value;
    const desc = document.getElementById("todoDesc").value;

    await fetch(`${API_URL}/add`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ name, desc })
    });

    document.getElementById("todoForm").reset();

    getTodos();
});

// Delete todo
async function deleteTodo(id) {

    await fetch(`${API_URL}/todo/${id}`, {
        method: "DELETE"
    });

    getTodos();
}

// Edit todo
async function editTodo(id) {

    const name = prompt("Enter new task name:");
    const desc = prompt("Enter new description:");

    if (name === null || desc === null) return;

    await fetch(`${API_URL}/todo/${id}`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ name, desc })
    });

    getTodos();
}

// Load todos when page opens
getTodos();
