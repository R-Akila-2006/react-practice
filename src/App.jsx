import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Car from './components/Car'
import Garage from './components/Garage'
import ConditionalRendring from './components/ConditionalRendring'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Garage/>
    
      <ConditionalRendring/>
      
    </>

  )
}

export default App
