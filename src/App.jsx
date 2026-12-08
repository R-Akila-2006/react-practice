import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Car from './components/Car'
import Garage from './components/Garage'
import ConditionalRendring from './components/ConditionalRendring'
import List from './components/List'
import ExampleOfList from './components/ExampleOfList'



function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Garage/>
    
      <ConditionalRendring/>
      <List/>
      <ExampleOfList/>
     
      
    </>

  )
}

export default App
