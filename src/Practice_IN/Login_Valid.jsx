
import { useState } from "react";
export const Login_Valid= ()=>{

    const[user,setUser]=useState("");
    const[pwd,setPwd]=useState("");

    const login =()=>{
        if(user==="admin" && pwd==="1234"){
            alert("Login Success");
        }
        else{
            alert("Login Failed");
        }
    }

    return(
    <>

        <input onChange={(e)=>setUser(e.target.value)} placeholder="Enter your username"/><br/>
        <input onChange= {(e)=>setPwd(e.target.value)} placeholder="Enter your password"/><br/>

<button onClick={login}>Login</button>
        

    </>
    );
}