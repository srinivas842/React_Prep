import { useState } from "react";

export function Delete_List() {

    const [users, setUsers] = useState([

        "A",

        "B",

        "C"

    ]);

    const remove = (name) => {

        setUsers(

            users.filter(item => item !== name)

        );

    }

    return (

        <>

            {

                users.map(item =>

                    <div key={item}>

                        {item}

                        <button

                            onClick={() => remove(item)}

                        >

                            Delete

                        </button>

                    </div>

                )

            }

        </>

    );

}