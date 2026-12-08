//Befor using State we need to import the usestate//
import { useState } from "react";
//useState is used to store the current state value and functiona to be unpdate//
// They allow us to use React features in functional components.
// State is used to store and manage data in a component.
//When the state changes, React automatically updates the UI.//
function State(){
    //store the value //
    const [clour,setColor] = useState("Red");
    //const [stateName, setStateName] = useState(initialValue)
    // stateName stores the current state value.
    // setStateName is used to update the state.
    return(
        <>
        <h1>My favourite clour is {clour}</h1>
        <button onClick={()=>{setColor("Blue")}}>click to change the clour</button>

        </>
    )
}
export default State;