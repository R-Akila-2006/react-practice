import "./ConditionalRendring.css";
import ConditionProps from "./ConditionProps";
//Conditional Rendering means display the different UI element based on the conditiona//
function ConditionalRendring(){
    //We use condition rendring using if else statement//
    const cardetail = true;

    let result = null;
    //if the cardetail == true create div and show the detail//
    if(cardetail == true){
        result = (
            <div className="cardetail">
                <h1>Condition is true</h1>
                <h1>Ford</h1>
                <h1>Black</h1>
            </div>

        )
       
    }
    // else part execut when if statement become false//
    else{
        result = (
            <div className="nocardetail">
                <h1>condition false</h1>
                <h1>Car detail not found</h1>
            </div>        
            )
    }

    //now we can use the conditiona rendring using ternary operator//
    let a = 10;
    let b = (a===10 ? <h1>value of a is 10</h1>:<h1>unkown value</h1>)

    //we can use condition rendring using and operator//
    // Using logical AND (&&) to display an element only when the condition is true.//
    let c =54;
    let d = c===54 && <h1>value of C is 54</h1>

    //Now we can use conditiona rendring using props//
    // now I create car details passing the detail to ConditionalProps Component//
    const conditionRendringProps = {brand :"Toyota" , color :"Blue", speed :250}




    return(
        <>
        <h1>ConditinalRendring</h1>
        <h1>show the car detail using if and else statement</h1>
        {result}
        <h1>condition Rendring using ternary operator</h1>
        {b}
        <h1>condition Rendring using logical And operator</h1>
        {d}
        <h1>condition Rendring using props</h1>
        <ConditionProps conditionRendringProps ={conditionRendringProps}/>
        </>
        
        
    )
}
export default ConditionalRendring;