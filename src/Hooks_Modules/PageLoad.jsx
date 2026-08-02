import { useEffect,useState ,useRef,useMemo,useCallback} from "react";
import axios from "axios";

export function PageLoad(){

  const[data,setData]=useState(null);
  const[searchItem,setSearchItem]=useState(null);

  const refDOM=useRef(null);  // useRef is used to check whether the component is loaded or not.

  const size=useWindowSize();  // custom hook to get the window size.

  const initialData=useInitialAPICall({url:"https://fakestoreapi.com/users"}); // custom hook to get the initial data from the API.
/*
   useEffect(()=>{
    console.log("Writing Callback function inside useEffect");

     const fetchData=()=>{
        if(refDOM.current ==null || refDOM.current ){
        axios.get("https://fakestoreapi.com/users").then(x=>{
            if(x.status===200){
                alert("Data Fetched Successfully");
                console.log("Users Data",x.data)
                setData(x.data)
                refDOM.current=true;
            }
            
        })
    }
     }
     fetchData();
   },[searchItem],initialData); // dependency array is empty so it will run only once when the component is mounted
*/
useEffect(()=>{
  console.log("Writing callback function inside effect");
    const fetchData=()=>{
       if(refDOM.current == null || !refDOM.current){
         axios.get("https://fakestoreapi.com/users")
         .then(x=>{
            if(x.status===200){
                alert("Fetched data successfully");
                console.log("users data",x.data);
                setData(x.data);
                refDOM.current=true;
            }
         })
       }
    }

fetchData();
},[searchItem,initialData]);

   const filterData= useMemo(()=>{
    
   return initialData&&initialData?.filter(x=>{
          return x.name.firstname.toLowerCase().includes("john");
     })



   },[data])

   const handleSubmit=
    useCallback(()=>{
   },[data])
  
    return(
        <div>
         
           
                <p>User :</p>
                {
                   
                   filterData&& filterData?.map( (x,i)=>{
                       return <p key={i+1}>{x.name.firstname}</p> 
                    })
                }
                 <div>
                    <p>Window Size Width: {size?.width}</p>
                    <p>Window Size : {size?.height}</p>
                </div>
            </div>

           

    )
}

export const useWindowSize=()=>{
    const[windowSize,setWindowSize]=useState(null);

    useEffect(()=>{
        const resizeCalculation=()=>{
            setWindowSize({width:window.innerWidth,
                height:window.innerHeight})

        }

        window.addEventListener("resize",resizeCalculation);

        return()=>{
            window.removeEventListener("resize",resizeCalculation);
        }

    },[])

    return windowSize;

}

export const useInitialAPICall=({url})=>{

    const[data,setData]=useState(null);

    useEffect (()=>{

        const fetchData=()=>{
            axios.get(url)
            .then(x=>{
                setData(x.data);
            })
        }
          fetchData();
    },[])

  
    return data;

}