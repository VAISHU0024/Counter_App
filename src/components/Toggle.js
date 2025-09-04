import React, { useState } from 'react'

function Toggle() {
    const[isDark,setDark] = useState(false);

  return (
    <div style={{
        backgroundColor: isDark ? '#b286c5ff' : '#F7C29C',
        color: isDark ? '#e8c710ff' : '#9f16d9ff',
        height:'100vh',
        textAlign:'center',
        paddingTop: 50
    }}>
        <h3>{isDark ? 'Dark Theme' : 'Light Theme'}</h3>
      <button onClick={() =>setDark(!isDark)}>Toggle Theme</button>
    </div>
  )
}

export default Toggle
