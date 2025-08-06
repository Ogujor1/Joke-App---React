import React from "react";

function Joke(props){
  
  return(
    <div>
      <h2 style={{display: !props.Question && "none", backgroundColor:"#cc67ffff"}}>Question: {props.Question}</h2>
      <h2 style={{color: !props.Punchline && "grey"}}>Answer: {props.Punchline}</h2>
      <hr/>
    </div>
  ) 
}
export default Joke
