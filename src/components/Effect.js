import React, { useEffect, useState } from 'react'

function Effect() {
    //State Variable
    const[name, setName] = useState('');

    useEffect( () => {
            const saved = localStorage.getItem('name');
            if(saved) setName(saved);
        },[]
    );

    const handleChange = (e) => {
        setName(e.target.value);

        //Get NAme from value from and store in local storage web browser
        localStorage.setItem('name',e.target.value);
    }
  return (

    <div style={{marginTop:'50px',textAlign:'center'}}>
      <input  type='text' placeholder='Enter your Name' value={name} onChange={handleChange}/>
      <p>Hello, {name || 'Guyss...'}</p>
    </div>
  )
}

export default Effect 

