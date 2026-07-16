

export const Condition =()=> {

    const isLogin=false;

 return(
    <>
    {
       isLogin ?
       <h1>Welcome to app</h1>:
       <h1>Pls Login </h1>
    }
    </>
 )
}