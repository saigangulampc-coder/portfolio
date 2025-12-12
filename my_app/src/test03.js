import React, { useState } from 'react';


function Test03(){
    const [numo,setnumo]=useState(0);
    return(
   <div> <p>now, the id is {numo}</p>
    <button onClick={() => setnumo(numo - 1)}>
        Click me
      </button>
   </div> );
}

export default Test03;