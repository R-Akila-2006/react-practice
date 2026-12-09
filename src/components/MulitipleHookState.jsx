import { use } from "react";
import { useState } from "react";
function MulitipleHookState(){

    const [id,setId] = useState("1");
    const [name,setName] = useState("Ak");
    const [mark,setMark] = useState("500");
    const [depart,setDeaprt] = useState("CSBS");

    //The above lines is the multiple state //
    //Instead of creating thease line we create a object reduce the code line//

    const [Student , SetStudent] = useState({
        StudentId : "1",
        StudentName : "Potter",
        StudentMark : "500",
        StudentDepart : "CSBS"


    })

   


    

    return(
        <>
        <h1>Multiple Hook State and State with Object</h1>
        <h1> Display the Student Details Using Multiple State</h1>
        <h2>Id:{id}</h2>
        <h2>Name:{name}</h2>
        <h2>Mark:{mark}</h2>
        <h2>Department:{depart}</h2>  

        {/* Using Object */}
        <h1> Display the Student Details Using Object</h1>
        <h2>Id:{Student.StudentId}</h2>
        <h2>Name:{Student.StudentName}</h2>
        <h2>Mark:{Student.StudentMark}</h2>
        <h2>Department:{Student.StudentDepart}</h2> 

      

        </>
    )
}
export default MulitipleHookState;