import { useState } from "react";

/*
export function Counter() {

    const[count,setCount]=useState(0);

    return(
        <div>
            <h1>Counter </h1>
            <h2>Count:{count}</h2>

            <button onClick={ ()=>setCount(count+1)}>Increment</button><br/>
            <button onClick={ ()=>setCount(count-1)}>Decrement</button>
        </div>
    )
}*/

export function Counter() {

    const[count,setCount]=useState(0);
    return(
        <>
           <h1>Counter</h1>
           <p>Count :{count}</p>

           <button onClick={()=>setCount(count+1)}>Increment</button> <br/>
           <button onClick ={ ()=>setCount(count-1)}>Decrement</button>

        </>
    )
}