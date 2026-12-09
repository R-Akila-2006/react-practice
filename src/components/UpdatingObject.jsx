import { useState } from "react"
function UpdatingObject(){
    const [student,SetStudent] = useState(
        {
            id:1,
            name:"potter",
            department :"CSBS",
            mark :500
        }
    )

    //we can create function called updatemark()

    // function UpdateMark(){
    //     SetStudent({mark :599})

    // }



    //The above method change the mark but remaining details does not appear//
    //So we can use other method to change the mark of the student//
    //In this method we need to copy the previous valuee//

    function UpdateMark(){
       SetStudent(previousState=>{
        return{... previousState, mark:599}

       })
    }

    // ... ->This 3 dot called spread operator used to copy the all existing properties into new object//
    

  


    return(
        <> 
        <h1>Updating Object in State</h1>
        <h2>Id:{student.id}</h2>
        <h2>Name:{student.name}</h2>
        <h2>Mark:{student.mark}</h2>
        <h2>Department:{student.department}</h2> 
        <button onClick={UpdateMark}>change the Mark</button>    
        
        
        
        
        
        
        
         </>
    )
}
export default UpdatingObject