const form = document.getElementById("task-form");
const todo_container = document.getElementById("todos");
const clearCompletedBtn = document.getElementById("clear-completed");
const filtercontainer = document.getElementById("filters");

function renderTodo(todos) {
  todo_container.innerHTML = "";
  for (let todo of todos) {
    const div = document.createElement("div");
    div.className = "flex justify-between items-center p-3 bg-white rounded-lg shadow-sm border border-gray-200";
    div.innerHTML = `
      <h4 class="text-gray-800">${todo.task}</h4>
      <div id="${todo._id}" class="flex gap-2">
        <button id="update" class="px-3 py-1 rounded-lg ${todo.status ? 'bg-yellow-500 hover:bg-yellow-600' : 'bg-green-500 hover:bg-green-600'} text-white transition">${todo.status ? "Undo" : "Complete"}</button>
        <button id="delete" class="px-3 py-1 rounded-lg bg-red-500 hover:bg-red-600 text-white transition">Delete</button>
      </div>
    `;
    todo_container.prepend(div);
  }
}

async function updateTodo(id) {
  await axios.put(`http://localhost:4000/todo/update/${id}`);
  getAllTodo();
}

async function deleteTodo(id) {
  await axios.delete(`http://localhost:4000/todo/delete/${id}`);
  getAllTodo();
}

async function clearCompletedTodos() {
  await axios.delete("http://localhost:4000/todo/clear");
  getAllTodo();
}

todo_container.addEventListener("click", async (e) => {
  const btnId = e.target.id;
  const todoId = e.target.parentElement.id;
  if (btnId === "update") {
    updateTodo(todoId);
  }
  if (btnId === "delete") {
    deleteTodo(todoId);
  }
});

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const input = e.target.children[0].children[0]; // Access input inside the flex div
  const text = input.value.trim();
  if (text) {
    await axios.post("http://localhost:4000/todo/create", { task: text });
    input.value = "";
    getAllTodo();
  }
});

async function getAllTodo() {
  let res = await axios.get("http://localhost:4000/todo/all");
  let todos = res.data.todos;
  renderTodo(todos);
}

async function filterTodo(filter) {
  const res = await axios.get("http://localhost:4000/todo/filter", {
    params: { filter }
  });
  renderTodo(res.data.todos);
}

filtercontainer.addEventListener("click", (e) => {
  const btnId = e.target.id;
  const filterBtns = filtercontainer.children;
  if (btnId === "all") {
    filterTodo("all");
    e.target.className = "px-3 py-1 rounded-lg bg-blue-500 text-white hover:bg-blue-600 transition";
    filterBtns[1].className = "px-3 py-1 rounded-lg bg-gray-200 hover:bg-gray-300 transition";
    filterBtns[2].className = "px-3 py-1 rounded-lg bg-gray-200 hover:bg-gray-300 transition";
  } else if (btnId === "active") {
    filterTodo("active");
    e.target.className = "px-3 py-1 rounded-lg bg-blue-500 text-white hover:bg-blue-600 transition";
    filterBtns[0].className = "px-3 py-1 rounded-lg bg-gray-200 hover:bg-gray-300 transition";
    filterBtns[2].className = "px-3 py-1 rounded-lg bg-gray-200 hover:bg-gray-300 transition";
  } else if (btnId === "completed") {
    filterTodo("completed");
    e.target.className = "px-3 py-1 rounded-lg bg-blue-500 text-white hover:bg-blue-600 transition";
    filterBtns[0].className = "px-3 py-1 rounded-lg bg-gray-200 hover:bg-gray-300 transition";
    filterBtns[1].className = "px-3 py-1 rounded-lg bg-gray-200 hover:bg-gray-300 transition";
  }
});

clearCompletedBtn.addEventListener("click", clearCompletedTodos);

getAllTodo();