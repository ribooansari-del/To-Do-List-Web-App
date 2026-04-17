// Get DOM elements
const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');
const taskCount = document.getElementById('taskCount');
const clearCompletedBtn = document.getElementById('clearCompletedBtn');

// Load tasks from localStorage when page loads
let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

// Display tasks on page load
displayTasks();

// Add task when Add button is clicked
addBtn.addEventListener('click', addTask);

// Add task when Enter key is pressed
taskInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        addTask();
    }
});

// Clear all completed tasks
clearCompletedBtn.addEventListener('click', clearCompleted);

// Function to add a new task
function addTask() {
    const taskText = taskInput.value.trim();
    
    if (taskText === '') {
        alert('Please enter a task!');
        return;
    }
    
    // Create task object
    const task = {
        id: Date.now(),
        text: taskText,
        completed: false
    };
    
    // Add to tasks array
    tasks.push(task);
    
    // Save to localStorage
    saveTasks();
    
    // Clear input
    taskInput.value = '';
    
    // Update display
    displayTasks();
    
    // Focus back on input
    taskInput.focus();
}

// Function to display tasks
function displayTasks() {
    // Clear the list
    taskList.innerHTML = '';
    
    if (tasks.length === 0) {
        // Show empty message
        taskList.innerHTML = '<div class="empty-message">✨ No tasks yet. Add one above!</div>';
        taskCount.textContent = '0 tasks';
        return;
    }
    
    // Filter and sort tasks (incomplete first)
    const sortedTasks = [...tasks].sort((a, b) => a.completed - b.completed);
    
    // Loop through tasks and create list items
    sortedTasks.forEach(task => {
        const li = document.createElement('li');
        
        if (task.completed) {
            li.classList.add('completed');
        }
        
        // Task content wrapper (clickable)
        const taskContent = document.createElement('div');
        taskContent.classList.add('task-content');
        taskContent.onclick = () => toggleTask(task.id);
        
        // Checkbox
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.classList.add('task-checkbox');
        checkbox.checked = task.completed;
        checkbox.onclick = (e) => {
            e.stopPropagation();
            toggleTask(task.id);
        };
        
        // Task text
        const taskText = document.createElement('span');
        taskText.classList.add('task-text');
        taskText.textContent = task.text;
        
        // Append to task content
        taskContent.appendChild(checkbox);
        taskContent.appendChild(taskText);
        
        // Delete button
        const deleteBtn = document.createElement('button');
        deleteBtn.classList.add('delete-btn');
        deleteBtn.textContent = 'Delete';
        deleteBtn.onclick = (e) => {
            e.stopPropagation();
            deleteTask(task.id);
        };
        
        // Append to list item
        li.appendChild(taskContent);
        li.appendChild(deleteBtn);
        
        // Add to task list
        taskList.appendChild(li);
    });
    
    // Update task count
    updateTaskCount();
}

// Function to toggle task completion
function toggleTask(id) {
    const task = tasks.find(t => t.id === id);
    if (task) {
        task.completed = !task.completed;
        saveTasks();
        displayTasks();
    }
}

// Function to delete a task
function deleteTask(id) {
    tasks = tasks.filter(t => t.id !== id);
    saveTasks();
    displayTasks();
}

// Function to clear completed tasks
function clearCompleted() {
    const hasCompleted = tasks.some(t => t.completed);
    
    if (!hasCompleted) {
        alert('No completed tasks to clear!');
        return;
    }
    
    if (confirm('Delete all completed tasks?')) {
        tasks = tasks.filter(t => !t.completed);
        saveTasks();
        displayTasks();
    }
}

// Function to update task count display
function updateTaskCount() {
    const incompleteCount = tasks.filter(t => !t.completed).length;
    const totalCount = tasks.length;
    
    if (incompleteCount === 0) {
        taskCount.textContent = `${totalCount} task${totalCount !== 1 ? 's' : ''} • All done! 🎉`;
    } else {
        taskCount.textContent = `${incompleteCount} task${incompleteCount !== 1 ? 's' : ''} remaining`;
    }
}

// Function to save tasks to localStorage
function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
} 
