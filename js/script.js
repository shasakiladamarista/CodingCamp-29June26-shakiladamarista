// Theme Management
const themeToggle = document.getElementById('themeToggle');
const body = document.body;

function loadTheme() {
    const theme = localStorage.getItem('theme') || 'light';
    body.setAttribute('data-theme', theme);
}

themeToggle.addEventListener('click', () => {
    const currentTheme = body.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    body.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
});

// Greeting & DateTime
function updateDateTime() {
    const now = new Date();
    const hours = now.getHours();
    
    // Greeting based on time
    let greeting, emoji;
    if (hours < 12) {
        greeting = 'Good Morning';
        emoji = '☀️';
    } else if (hours < 18) {
        greeting = 'Good Afternoon';
        emoji = '🌤️';
    } else {
        greeting = 'Good Evening';
        emoji = '🌙';
    }
    
    document.getElementById('greeting').textContent = greeting;
    document.getElementById('greetingEmoji').textContent = emoji;
    
    // Time display (HH:MM format)
    const timeString = now.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
    });
    document.getElementById('timeDisplay').textContent = timeString;
    
    // Date display
    const dateString = now.toLocaleDateString('en-US', {
        weekday: 'long',
        month: 'long',
        day: 'numeric',
        year: 'numeric'
    });
    document.getElementById('dateDisplay').textContent = dateString;
}

// Custom Name
function loadUserName() {
    let userName = localStorage.getItem('userName');
    if (!userName) {
        userName = prompt('Welcome! What\'s your name?') || 'Friend';
        localStorage.setItem('userName', userName);
    }
    document.getElementById('userName').textContent = userName;
}

// Focus Timer
let timerInterval;
let timeLeft = 25 * 60;
let isRunning = false;

function updateTimerDisplay() {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    document.getElementById('timerDisplay').textContent = 
        `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
}

document.getElementById('startBtn').addEventListener('click', () => {
    if (!isRunning) {
        isRunning = true;
        timerInterval = setInterval(() => {
            if (timeLeft > 0) {
                timeLeft--;
                updateTimerDisplay();
            } else {
                clearInterval(timerInterval);
                isRunning = false;
                alert('🎉 Focus session complete! Great work!');
                timeLeft = 25 * 60;
                updateTimerDisplay();
            }
        }, 1000);
    }
});

document.getElementById('stopBtn').addEventListener('click', () => {
    if (isRunning) {
        clearInterval(timerInterval);
        isRunning = false;
    }
});

document.getElementById('resetBtn').addEventListener('click', () => {
    clearInterval(timerInterval);
    isRunning = false;
    timeLeft = 25 * 60;
    updateTimerDisplay();
});

// To-Do List
let todos = JSON.parse(localStorage.getItem('todos')) || [];

function saveTodos() {
    localStorage.setItem('todos', JSON.stringify(todos));
}

function renderTodos() {
    const todoList = document.getElementById('todoList');
    todoList.innerHTML = '';
    
    todos.forEach((todo, index) => {
        const li = document.createElement('li');
        li.className = `todo-item ${todo.done ? 'done' : ''}`;
        
        li.innerHTML = `
            <input type="checkbox" class="todo-checkbox" ${todo.done ? 'checked' : ''}>
            <span class="todo-text">${todo.text}</span>
            <button class="edit-btn">Edit</button>
            <button class="delete-btn">Delete</button>
        `;
        
        li.querySelector('.todo-checkbox').addEventListener('change', (e) => {
            todos[index].done = e.target.checked;
            saveTodos();
            renderTodos();
        });
        
        li.querySelector('.edit-btn').addEventListener('click', () => {
            const newText = prompt('Edit task:', todo.text);
            if (newText && newText.trim()) {
                todos[index].text = newText.trim();
                saveTodos();
                renderTodos();
            }
        });
        
        li.querySelector('.delete-btn').addEventListener('click', () => {
            if (confirm('Delete this task?')) {
                todos.splice(index, 1);
                saveTodos();
                renderTodos();
            }
        });
        
        todoList.appendChild(li);
    });
}

document.getElementById('addBtn').addEventListener('click', () => {
    const input = document.getElementById('todoInput');
    const text = input.value.trim();
    
    if (text) {
        // Prevent duplicate tasks
        if (todos.some(todo => todo.text.toLowerCase() === text.toLowerCase())) {
            alert('⚠️ This task already exists!');
            return;
        }
        
        todos.push({ text, done: false });
        saveTodos();
        renderTodos();
        input.value = '';
    }
});

document.getElementById('todoInput').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        document.getElementById('addBtn').click();
    }
});

// Quick Links
let links = JSON.parse(localStorage.getItem('links')) || [];

function saveLinks() {
    localStorage.setItem('links', JSON.stringify(links));
}

function renderLinks() {
    const linksList = document.getElementById('linksList');
    linksList.innerHTML = '';
    
    links.forEach((link, index) => {
        const div = document.createElement('div');
        div.className = 'link-item';
        
        div.innerHTML = `
            <a href="${link.url}" target="_blank" class="link-btn">${link.name}</a>
            <button class="remove-link-btn">Remove</button>
        `;
        
        div.querySelector('.remove-link-btn').addEventListener('click', () => {
            if (confirm('Remove this link?')) {
                links.splice(index, 1);
                saveLinks();
                renderLinks();
            }
        });
        
        linksList.appendChild(div);
    });
}

document.getElementById('addLinkBtn').addEventListener('click', () => {
    const nameInput = document.getElementById('linkName');
    const urlInput = document.getElementById('linkUrl');
    const name = nameInput.value.trim();
    let url = urlInput.value.trim();
    
    if (name && url) {
        // Add https:// if no protocol specified
        if (!url.startsWith('http://') && !url.startsWith('https://')) {
            url = 'https://' + url;
        }
        
        links.push({ name, url });
        saveLinks();
        renderLinks();
        nameInput.value = '';
        urlInput.value = '';
    }
});

// Initialize
loadTheme();
loadUserName();
updateDateTime();
setInterval(updateDateTime, 1000);
updateTimerDisplay();
renderTodos();
renderLinks();
