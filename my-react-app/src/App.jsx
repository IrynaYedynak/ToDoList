import { useState, useEffect } from 'react'
import './ToDoList.css'
import completeicon from './images/completeicon.svg'
import deleteicon from './images/deleteicon.svg'
import { useTheme } from './ThemeContext'
import ThemeToggle from './themeToggle'

function ToDoList() {
const { Theme } = useTheme();
// Завантажуємо завдання з localStorage або ставимо порожній масив
    const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem('tasks');
    return savedTasks ? JSON.parse(savedTasks) : [];
  });
  const [newTask, setNewTask] = useState('');

  // Зберігаємо завдання в localStorage при їх зміні
    useEffect(() => {
  try {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  } catch (e) {
    console.error('Помилка збереження в localStorage:', e);
  }
}, [tasks]);

  const handleAddTask = () => {
    if (newTask.trim() === '') return; //якщо поле пусте, або пробіли, то нічого не додаєтьсяю trim прибирає пробіли

    const newItem = { // один обєкт який додається
      id: Date.now(),
      text: newTask,
      completed: false,
    };

    setTasks([...tasks, newItem]); // додаємо в кінець нову задачу
    setNewTask('');
  };

  const toggleComplete = (id) => {
    const updatedTasks = tasks.map(task => 
      task.id === id ? {...task, completed: !task.completed } : task
    );
    setTasks(updatedTasks);
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !==id));
  };

  const clearAllTasks = () => {
    setTasks([]);
      localStorage.removeItem('tasks');
};

  const sortedTasks = [...tasks].sort((a, b) => {
    if (a.completed === b.completed) return 0;
    return a.completed ? 1 : -1;
  });

  return (
    <div>
      <h1>To-Do List</h1>
      <ThemeToggle />
      <div className="add-task">
        <input 
      type="text"
      maxLength={50} // макстимальна кількість символів
      className='custom-input'
      value={newTask}
      onChange={(e) => setNewTask(e.target.value)}
      placeholder='Нове завдання'/>
      <button className='add-task-btn' onClick={handleAddTask}>Додати</button>
      <button className='remove-task-btn' onClick={clearAllTasks}>Очистити все</button>
      </div>
      <ul className="custom-list">
        {sortedTasks.map(task => (
          <li className="custom-item" key={task.id}>
            <div className="task-item">
              <button className="icon-btn" onClick={() => toggleComplete(task.id)}>
                <img src={completeicon} alt="done" />
              </button>

        <span className={task.completed ? "task-text completed" : "task-text"}>
          {task.text}
        </span>

        <button className="icon-btn" onClick={() => deleteTask(task.id)}>
          <img src={deleteicon} alt="delete" />
        </button>
      </div>
    </li>
  ))}
</ul>


    </div>
  );
}

export default ToDoList
