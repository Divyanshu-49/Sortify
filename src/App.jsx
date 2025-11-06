import { useState } from 'react'
import './App.css'
import HomePage from './components/Home'
// import { AlgoVisualizer } from './components/AlgoVisualizer'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <AlgoVisualizer></AlgoVisualizer>
    </>
  )
}

export default App
