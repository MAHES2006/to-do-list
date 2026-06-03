const input = document.getElementById('input');
const addButton = document.getElementById('add');
const taskList = document.getElementById('task-list');  
addButton.addEventListener('click', () => {
    const task = input.value.trim();
    if (task) {
        const listItem = document.createElement('li');
        listItem.textContent = task;
        taskList.appendChild(listItem);
        input.value = '';
    }
});

