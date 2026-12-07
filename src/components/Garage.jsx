//Now I use car component inside the Garage component //
//Create a Garage components//
//First we need to import the Car component //


//props ->props is means properties it is used to pass the data from parent components to child components//
//We can pass the multiple data using props //

import Car from "./Car";

function Garage(){
    // const brand = "Ford";
    // const clour = "Black"
    //we can also give props in object // 
    const CarInfo = {brand :"Ford",clour:"Red"}

    
    return(
        <>
        <h2>Who lived Inside my Garage?</h2>
        {/* <Car brand={brand} clour = {clour}/> */}
        {/* The above pass the brand name to Car component */}
        <Car CarInfo = {CarInfo}/>
        {/* Now we can pass the object instead of brand and colour */}
        
        </>
      
    )
}
export default Garage;