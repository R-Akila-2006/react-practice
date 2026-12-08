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
import State from './components/State'
import UseStateExample from './components/UseStateExample'



function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    {/* Components , props , Condtional Rendring */}
      {/* <Garage/>
    
      <ConditionalRendring/>
      <List/>
      <ExampleOfList/> */}

      {/* State and useState */}
      <State/>
      <UseStateExample/>
     
      
    </>

  )
}

export default App
