
export const List = () => {
  const names = ["hari", "somesh", "ramesh"];
  return (
    <>
      <h1>Lists of Users</h1>
      <ul>
        {names.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
       
       <h2>New Users :</h2>


      { names.map((x,y)=>
       <li key={y}>{x}</li>
      )}

      
      </ul>
    </>
  );
};

