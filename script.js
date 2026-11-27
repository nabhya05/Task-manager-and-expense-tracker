// State Initialization
let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
let expenses = JSON.parse(localStorage.getItem('expenses')) || [];

// DOM Elements
const taskForm = document.getElementById('taskForm');
const taskInput = document.getElementById('taskInput');
const taskList = document.getElementById('taskList');

const expenseForm = document.getElementById('expenseForm');
const expenseTitle = document.getElementById('expenseTitle');
const expenseAmount = document.getElementById('expenseAmount');
const expenseList = document.getElementById('expenseList');

const pendingCount = document.getElementById('pendingCount');
const completedCount = document.getElementById('completedCount');
const totalExpense = document.getElementById('totalExpense');

const themeToggle = document.getElementById('themeToggle');
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

// Render Functions
function renderAll() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
  localStorage.setItem('expenses', JSON.stringify(expenses));

  // Render Tasks
  taskList.innerHTML = '';
  tasks.forEach((task, index) => {
    const li = document.createElement('li');
    li.innerHTML = `
      <span class="task-text ${task.done ? 'done' : ''}" onclick="toggleTask(${index})">
        ${task.text}
      </span>
      <button class="btn-delete" onclick="deleteTask(${index})">✕</button>
    `;
    taskList.appendChild(li);
  });

  // Render Expenses
  expenseList.innerHTML = '';
  let total = 0;
  expenses.forEach((exp, index) => {
    total += exp.amount;
    const li = document.createElement('li');
    li.innerHTML = `
      <span>${exp.title} — <strong>₹${exp.amount.toLocaleString('en-IN')}</strong></span>
      <button class="btn-delete" onclick="deleteExpense(${index})">✕</button>
    `;
    expenseList.appendChild(li);
  });

  // Update Overview Counters
  const completed = tasks.filter(t => t.done).length;
  pendingCount.textContent = tasks.length - completed;
  completedCount.textContent = completed;
  totalExpense.textContent = `₹${total.toLocaleString('en-IN')}`;
}

// Task Actions
taskForm.addEventListener('submit', (e) => {
  e.preventDefault();
  tasks.push({ text: taskInput.value.trim(), done: false });
  taskInput.value = '';
  renderAll();
});

window.toggleTask = (index) => {
  tasks[index].done = !tasks[index].done;
  renderAll();
};

window.deleteTask = (index) => {
  tasks.splice(index, 1);
  renderAll();
};

// Expense Actions
expenseForm.addEventListener('submit', (e) => {
  e.preventDefault();
  expenses.push({
    title: expenseTitle.value.trim(),
    amount: parseFloat(expenseAmount.value)
  });
  expenseTitle.value = '';
  expenseAmount.value = '';
  renderAll();
});

window.deleteExpense = (index) => {
  expenses.splice(index, 1);
  renderAll();
};

// Responsive Mobile Menu & Theme Toggle
menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

themeToggle.addEventListener('click', () => {
  const isDark = document.body.getAttribute('data-theme') === 'dark';
  document.body.setAttribute('data-theme', isDark ? 'light' : 'dark');
  themeToggle.textContent = isDark ? '🌙' : '☀️';
});

// Initial Load
renderAll();