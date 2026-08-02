import { useState } from "react";

/*
export function Controlled_form() {

    const[name,setName]=useState("");

    const submit = ()=>{
        alert(`Form submitted with name: ${name}`)
    }

    return(
       <>
      <h1>Controlled Form</h1>
      <input value= {name}
      onChange={(e)=>setName(e.target.value)} placeholder="Enter your name"/>

      <button onClick={submit}>Submit</button>
</>
    );
}*/

export function Controlled_form(){

    const[name,setName]=useState("");

    const submit =() =>{
        alert(`Form Submitted with name ${name}`)
    }
    return(
        <>
           <h1>Controlled Component</h1>
           <input name={name}
           onChange={(e)=>setName(e.target.value)} placeholder="Enter your name"/>

           <button onClick={submit}>SUBMIT</button>
        </>
    )
}
