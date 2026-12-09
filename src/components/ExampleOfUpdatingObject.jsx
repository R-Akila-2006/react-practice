import { useState } from "react";

function EaxmpleOfUpdatingObject(){

    const [Employee ,setEmlpoyee] = useState(
        {
            id:1,
            name:"Ak",
            age : 20,
            salary : 25000,
            role : "Developer"

        }
    )

    function UpdateSalary(){
        setEmlpoyee(previous =>{
            return{... previous , salary:30000}
        })
    }


    return(
        <>
        <h1>Update the Employee Salary</h1>
        <h2>ID:{Employee.id}</h2>
        <h2>Name:{Employee.name}</h2>
        <h2>Age:{Employee.age}</h2>
        <h2>Salary:{Employee.salary}</h2>
        <h2>Role: {Employee.role}</h2>
        <button onClick={UpdateSalary}>Change the Salary</button>
        
        
        </>
    )
}
export default EaxmpleOfUpdatingObject;