document.addEventListener('DOMContentLoaded', function() {
    const addTaskForm = document.getElementById('addTaskForm');
    const tasksContainer = document.getElementById('tasksContainer');
    const emptyState = document.getElementById('emptyState');
    
    // Загрузка задач из localStorage при загрузке страницы
    loadTasks();
    
    // Обработчик отправки формы
    addTaskForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const taskTitle = document.getElementById('taskTitle').value.trim();
        const taskDescription = document.getElementById('taskDescription').value.trim();
        
        if (taskTitle) {
            addTask(taskTitle, taskDescription);
            addTaskForm.reset();
        }
    });
    
    // Функция добавления задачи
    function addTask(title, description = '') {
        // Скрыть сообщение о пустом списке
        if (emptyState) {
            emptyState.style.display = 'none';
        }
        
        // Создание элемента задачи
        const taskCard = document.createElement('div');
        taskCard.className = 'task-card';
        taskCard.innerHTML = `
            <h3 class="task-title">${escapeHtml(title)}</h3>
            ${description ? `<p class="task-description">${escapeHtml(description)}</p>` : ''}
            <div class="task-actions">
                <button class="btn btn-delete">Удалить</button>
            </div>
        `;
        
        // Добавление обработчика для кнопки удаления
        const deleteBtn = taskCard.querySelector('.btn-delete');
        deleteBtn.addEventListener('click', function() {
            taskCard.remove();
            saveTasks();
            checkEmptyState();
        });
        
        // Добавление задачи в контейнер
        tasksContainer.appendChild(taskCard);
        
        // Сохранение задач в localStorage
        saveTasks();
    }
    
    // Функция сохранения задач в localStorage
    function saveTasks() {
        const tasks = [];
        const taskCards = tasksContainer.querySelectorAll('.task-card');
        
        taskCards.forEach(card => {
            const title = card.querySelector('.task-title').textContent;
            const descriptionElement = card.querySelector('.task-description');
            const description = descriptionElement ? descriptionElement.textContent : '';
            
            tasks.push({ title, description });
        });
        
        localStorage.setItem('tasks', JSON.stringify(tasks));
    }
    
    // Функция загрузки задач из localStorage
    function loadTasks() {
        const savedTasks = localStorage.getItem('tasks');
        
        if (savedTasks) {
            const tasks = JSON.parse(savedTasks);
            
            if (tasks.length > 0) {
                emptyState.style.display = 'none';
                
                tasks.forEach(task => {
                    addTask(task.title, task.description);
                });
            }
        }
    }
    
    // Функция проверки пустого состояния
    function checkEmptyState() {
        const taskCards = tasksContainer.querySelectorAll('.task-card');
        
        if (taskCards.length === 0 && emptyState) {
            emptyState.style.display = 'block';
        }
    }
    
    // Функция экранирования HTML для безопасности
    function escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
});