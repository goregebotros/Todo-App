const loader = document.getElementById('loader');

const taskList = document.getElementById('taskList');

const searchInput = document.getElementById('searchInput');

const tasks = [
    {
        text: 'Learn HTML',
        completed: false
    },

    {
        text: 'Learn CSS',
        completed: false
    },

    {
        text: 'Learn JavaScript',
        completed: false
    }
];

function init() {

    setTimeout(() => {

        loader.style.opacity = '0';

        setTimeout(() => {

            loader.style.display = 'none';

        }, 500);

    }, 1500);

    renderTasks();
}

function renderTasks() {

    taskList.innerHTML = '';

    const filteredTasks = tasks.filter(task =>
        task.text.toLowerCase().includes(
            searchInput.value.toLowerCase()
        )
    );

    filteredTasks.forEach(task => {

        const li = document.createElement('li');

        li.className = `task-item ${task.completed ? 'completed' : ''}`;

        li.innerHTML = `
            <span>${task.text}</span>
        `;

        taskList.appendChild(li);
    });
}

searchInput.addEventListener('input', renderTasks);

init(); 