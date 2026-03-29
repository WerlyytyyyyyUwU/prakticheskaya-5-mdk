import React, { useState } from 'react';

interface Task {
  id: number;
  title: string;
  date: string;
  time: string;
}

function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [title, setTitle] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');

  const addTask = () => {
    if (!title.trim()) {
      alert('Введите название занятия!');
      return;
    }

    const newTask: Task = {
      id: Date.now(),
      title,
      date,
      time
    };

    setTasks([...tasks, newTask]);
    setTitle('');
    setDate('');
    setTime('');
  };

  const deleteTask = (id: number) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h1>Практическая работа №5: Расписание (TypeScript + React)</h1>

      <div style={{ marginBottom: '20px' }}>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Название занятия"
          style={{ padding: '8px', marginRight: '10px' }}
        />
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          style={{ padding: '8px', marginRight: '10px' }}
        />
        <input
          type="time"
          value={time}
          onChange={(e) => setTime(e.target.value)}
          style={{ padding: '8px', marginRight: '10px' }}
        />
        <button onClick={addTask}>Добавить</button>
      </div>

      <div>
        {tasks.map(task => (
          <div
            key={task.id}
            style={{
              padding: '10px',
              margin: '10px 0',
              background: '#e3f2fd',
              borderLeft: '4px solid #2196f3',
              borderRadius: '4px'
            }}
          >
            <strong>{task.title}</strong> — {task.date} {task.time}
            <button
              onClick={() => deleteTask(task.id)}
              style={{ float: 'right', fontSize: '16px' }}
            >
              ×
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;