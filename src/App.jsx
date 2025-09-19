import { useState } from 'react'

import './App.css'

function App() {
  const [name, setName] = useState('');
  const [tasks, setTasks] = useState([]);
let nextId = 0;
  return (
    <>
      <h1>To do list</h1>
      <input value={name}onChange={e => setName(e.target.value)} />
      <button onClick={() => {
        setTasks([ ...tasks,{ id: nextId++, name: name }
        ]);}}>Add</button>
        <ul>
          {tasks.map(tasks => (
          <li key={tasks.id}>{tasks.name} <button onClick={() => {setTasks(tasks.filter(t => t.id !== tasks.id));}} >Delete</button></li>
        ))}
  
        </ul>
        
        
      
    </>
  )
}

export default App
