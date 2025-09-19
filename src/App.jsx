import { useState } from 'react'

import './App.css'

function App() {
  const [name, setName] = useState('');
  const [tasks, setTasks] = useState([]);

  return (
    <>
      <h1>To do list</h1>
      <input value={name} />
      <button onClick={() =>{}} >Add</button>
        
        
      
    </>
  )
}

export default App
