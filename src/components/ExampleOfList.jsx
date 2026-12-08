import ExampleOfList1 from "./ExampleOfList1";
function ExampleOfList(){


    const PersonList =  [
        {
            id:1,
            name:"potter",
            skill :"Java"
        } ,
        {
            id:2,
            name :"Harry",
            skill :"python"
        },
        {
            id:3,
            name:"Ak",
            skill :"React"
        }
        
    ]
    const FinalNameList = PersonList.map((personName)=>(
        <h1 key={personName.id}>I am {personName.name} I know about {personName.skill}</h1>
    ))

    //using props//
    const CarDetails = [
        {
            id:1,
            name :"Toyota",
            speed :250

        },
        {
            id:2,
            name :"BMW",
            speed : 305
        },
        {
            id:3,
            name:"Mahindra",
            speed:202
        }

    ]
    const finalCardetail = CarDetails.map((detail)=>(
        <ExampleOfList1 key={detail.id} CarDetails = {detail}/>

    ))

 

    
  
    return(
        <>
        <h1>Access the mulitiple elemenet in List using map method</h1>
        {FinalNameList}

        <h1>Now we access the element in other componenet using props</h1>
        {finalCardetail}
       
        </>
    )
}
export default ExampleOfList;