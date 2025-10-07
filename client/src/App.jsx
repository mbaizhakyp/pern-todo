import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

//components
import InputTodo from './components/InputTodo';
import ListTodos from './components/ListTodos';

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <InputTodo/>
      <ListTodos/>
    </>
  )
}

export default App
