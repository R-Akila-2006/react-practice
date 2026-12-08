//List is very important in react //
//Before list we know about map method to access the all elemenet in the list//

//Keys is react//
//Keys are special attributes in React//
//They help React to identify each element uniquely in a list.//
// Keys are mainly used when rendering lists using the map() method.//

function List(){

    const nameList= ["AK","POTTER","HARRY"]

    const language = ["java","python","react"]

  

    //syntax of map mathos//
    //arrayname.map((arugument) =>( return statement))
    const finalList = nameList.map ((personName,index)=>(
        <h1 key={index}>{personName}</h1>

    ))

    const showLanguage  = language.map((lang,index)=>(
        <h1 key={index}>{lang}</h1>
    ))

    
    return(
        <>
        <h1>List using map function</h1>
        {finalList}
        {showLanguage}
        
        </>
    )
}
export default List;