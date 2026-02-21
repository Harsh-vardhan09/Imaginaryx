import React from 'react'

const UseState = () => {
    let x=0;
    function handleClick(){
        x++;
        console.log(x);
        
    }

  return (
    <div>
      <button onClick={handleClick}>count {x}</button>
    </div>
  )
}

export default UseState
