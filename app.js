import React from "react";
import Joke from "./component/joke";
import JokesData from "./component/jokesData"

function App(){

  const jokes = JokesData.map(joke =>
    <Joke key="id" Question={joke.Question} PunchLine={joke.Answer}/>
  )
  return(
    <div>{jokes}</div>
  )
}
export default App
