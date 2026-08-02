
import { useState, useEffect } from "react";
import axios from "axios";
/*
export function API_FETCH() {

    const[users,setUsers]=useState([]);

    useEffect(() => {
        axios.get("https://jsonplaceholder.typicode.com/users")
            .then(res => setUsers(res.data))
            .catch(err => console.error(err));
    }, []);

    return (
        <div>
            <h1>API FETCH USERS</h1>
            {users.map(user => (
                <p key={user.id}>{user.name}</p>
            ))}
        </div>
    );
} */

    export function API_FETCH() {

        const[users,setUsers]=useState([]);

        useEffect( ()=>{

            axios.get("https://jsonplaceholder.typicode.com/users")
            .then(res => setUsers(res.data))
            .then(err=>console.error(err))
        },[])

        return(
            <>
            <h1>API FETCH</h1>
            {
                users.map(user=>{
                    <p key={user.id}>{user.name}</p>
                })
            }

            </>
        )
    }