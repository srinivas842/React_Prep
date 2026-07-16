
import { useState, useEffect } from "react";
import axios from "axios";

export function API_FETCH() {
    const [users, setusers] = useState([]);

    useEffect(() => {
        axios.get("https://jsonplaceholder.typicode.com/users")
            .then(res => setusers(res.data))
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
}