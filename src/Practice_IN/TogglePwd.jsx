import { useState } from 'react';

export function TogglePwd() {

    const[show,setShow]=useState(false);
    const[open,setOpen]=useState(false);

    const[close,setClose]=useState(false);
        
    return(

        <div>

        <input type={close?"text":"password"} placeholder='Enter your name'/>
        <button onClick={()=>setClose(!show)} placeholder='Enter your keyword'/>

        <input type={show?"text":"password"} placeholder="Enter your password"/>

        <button onClick={()=>setShow(!show) }> {show?"Hide":"Show"} </button> <br/>

        <input type={open?"text":"password"} placeholder="Enter your sensitive data"/>

        <button onClick={()=>setOpen(!open)}>{open?"Open":"Close"}</button>

        </div>
    )
}