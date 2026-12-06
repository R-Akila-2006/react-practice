//functional components is use  JSX to display the UI //
//props ->props is means properties it is used to pass the data from parent components to child components//


//Creating a functional component named Car
function Car(props){
    //Extracting the brand value from using destructuring//
    // const {brand} = props;
    // const {clour} = props;

    const {CarInfo}= props;
    //CarInfo is a object that contains the brand and clour// 
    const { brand , clour} = CarInfo;
    //props ->props is means properties it is used to pass the data from parent components to child components//
    // const brand = "Ford";//
    ////now this brand name come from Garage components//


    const text = `Hi Iam ${clour} ${brand} Car `
    return(
        <>
         {/* return is used  display JSX elements */}
        <h1>{text}</h1></>
        //this output become Hi Iam Ford Car//
        //now this brand name come from Garage components//
    )
}

//export is used to we can use this Car components is other files // 
export default Car;
