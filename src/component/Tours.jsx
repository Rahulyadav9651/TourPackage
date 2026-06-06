import React from "react";
import Card from './Card'

const Tours =({tours, removeTourHandler})=>{

return(
<div className="container">
<div className="title"><h2>Plan With Rahul</h2></div>


<div className="cards">
{
    tours.map((tours)=>{
        return <Card {...tours} removeTourHandler={removeTourHandler}/>
    })

}

</div>

</div>

)

}

export default Tours