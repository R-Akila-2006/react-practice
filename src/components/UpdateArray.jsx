import { use, useState } from "react";

function UpdateArray(){


   const [name,setName] = useState(["ak","potter"])
   
   const final = name.map((name,index)=><h1 key={index}>{name}</h1>)

   function updatename(){
    setName(previous =>{
        return [... previous,"Harry"]
    })

   }

   function removename(){
    setName(previous =>{
        return previous.filter(name => name !="potter")
    })
   }
    return(
        <>
        <h1>Update array in state</h1>
        {final}
        <button onClick={updatename}>Add name</button>
        <button onClick={removename}>Remove potter</button>
        </>
    )
}
export default UpdateArray;