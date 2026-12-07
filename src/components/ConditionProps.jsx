import "./ConditionalRendring.css";
function ConditionProps(props) {
    const { conditionRendringProps } = props;
    const { brand, color, speed } = conditionRendringProps;

    const detail = true;
    let final = null;

    if(detail == true){
        final = (
            <div className="detail">
                <h1>Car details</h1>
                <h1>Brand: {brand}</h1>
                <h1>colour: {color}</h1>
                <h1>Speed: {speed}</h1>

            </div>
        )
    }
    else{
        final = (
            <div className="detail">
                <h1>Car detail not found</h1>
            </div>
        )
    }

    return (
        <>
            {/* <h1>Car details</h1>
            <h1>Brand: {brand}</h1>
            <h1>colour: {color}</h1>
            <h1>Speed: {speed}</h1> */}
            {final}
        </>
    );
}

export default ConditionProps;