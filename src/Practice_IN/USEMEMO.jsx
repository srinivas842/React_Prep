
import { useMemo, useState } from "react";
export function USEMEMO() {

    const[count,setCount]=useState('');

    const sqaure=useMemo(()=>{
         console.log("Calculating");
         return count*count;
    },[count] );

    const cube=useMemo ( ()=>{
            console.log("Calulating");
        return count*count*count;
    },[]);


    return (
        <>
        <h2>{sqaure}</h2>

        <button onClick= {() => setCount(count+1)}>
        INCREMENT </button>
        
        <h3>
            {cube}
        </h3>
        <button onClick= {()=>setCount(count-1)}>DECREMENT</button>

        </>
    )
}