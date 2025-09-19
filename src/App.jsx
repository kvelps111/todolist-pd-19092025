import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [task, setTask] = useState("No tasks yet add one above !")

  return (
    <>
      
      <h1>To do list</h1>
      <input type="text" name="task" id="task" placeholder='What needs to be done ?' />
      <button > Add</button><br />
      <p>{}</p>
        
        
      
    </>
  )
}

export default App
