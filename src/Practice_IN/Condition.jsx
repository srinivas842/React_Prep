

export const Condition = () => {
  const isLogin = false;

  return (
    
   <>
      {
         isLogin? 
         (
            <h1>Welcome to my app</h1>
         ):(
            <h1>Please Login</h1>
         )
      }
   </>
  );
};