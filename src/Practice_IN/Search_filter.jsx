import { useState } from "react";

export function Search_filter(){

    const[search,setSearch]=useState("");

    const users=["John","Doe","Jane","Smith","Alice","Bob"]

    const results=users.filter(item=>item.toLowerCase().includes(search.toLowerCase()));


   // const result2= users.filter(item=>item.toLowerCase().includes(search.toLowerCase()));
    return (


        <>
            <input onChange={(e)=>setSearch(e.target.value)} placeholder="Search user"/>
       
        {
            
    
               results.map(
                item=>
                <p key={item}>{item}</p>
               )
            
         
            }
            </>

    );
}