//import the UseState//
import { useState } from "react";
import "./ConditionalRendring.css"
function UseStateExample(){
    const [count,setCount] = useState(0)
    const [color , setColor] =useState("lightblue")
    const [colurChange , setchange] = useState("white")

    const names =["ak","potter"]
  
    
    return(

        <>

        <h1>CounterApp using useState</h1>
        <div className="counterApp">
            <h1>Counter APP</h1>
            <h2>{count}</h2>
            <button onClick={()=>{setCount(count+1)}}>Increase</button>
            <button onClick={()=>{setCount(count-1)}}>Decrease</button>

        </div>
        <h1>Changing BackGround Colur using UseState</h1>
        <div className="colurChange" style={{backgroundColor:color}}>
            <h1>Color Changer{color}</h1>
            <button onClick={()=>{setColor("red")}}>Red</button>
            <button onClick={()=>{setColor("white")}}>White</button>
            <button onClick={()=>{setColor("yellow")}}>Yellow</button>

        </div>

        <h1>Toggle Dark Mode</h1>

        <div className="toogle" style={{background:colurChange}}>
            <h1>BackGround {colurChange}</h1>
            <button onClick={()=>{setchange("black")}}>DarkMode</button>
            <button onClick={()=>{setchange("white")}}>LightMode</button>
        </div>
        


        
        </>
    )
}
export default UseStateExample;