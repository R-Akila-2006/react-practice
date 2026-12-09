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
import MulitipleHookState from './components/MulitipleHookState'
import UpdatingObject from './components/UpdatingObject'
import EaxmpleOfUpdatingObject from './components/ExampleOfUpdatingObject'
import UpdateArray from './components/UpdateArray'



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
      {/* <State/>
      <UseStateExample/> */}


      {/* MultipleHookState and state with Object and Updating object */}
      {/* <MulitipleHookState/>
      <UpdatingObject/>
      <EaxmpleOfUpdatingObject/> */}


      {/* Update Array in state */}
      <UpdateArray/>
      
    </>

  )
}

export default App
