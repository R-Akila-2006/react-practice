function ExampleOfList1(props){

    const CarDetails = props.CarDetails;
    const{id,name,speed} = CarDetails;


  
    return(
        <>
        <h1>Car id is {id} Car name is {name} car speed is{speed}</h1>

       
       
        </>
    )
}
export default ExampleOfList1;