
// ......use React UseState  hooks....


import React, {useState} from "react"; 

const Counter = () =>{

  const [count, setCount]=useState(0);
  const IncreageBy1 = () =>{
    setCount(count + 1);
   console.log("counter",count);
  };

  const DecreaseBy1 = () => {
    setCount(count - 1);
    console.log("counter",count);
  };

  return (
    <div>
      <h1>{count}</h1>
      <button onClick={IncreageBy1}>Increase</button>
      <button onClick={DecreaseBy1}>Decrease</button>
    </div>
  )


}

 export default Counter;
