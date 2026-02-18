import React from 'react'
import { useState,UseEffect } from 'react'

const lights = [
    {color : "red" , delay : 5000},
    {color : "yellow" , delay : 4000},
    {color : "green" , delay : 2000},
]
function g() {
    const [index,setIndex]=useState(0);
    
  return (
<>
<div style={{backgroundColor : "black"}}>
{lights.map((light,i)=>(
    <div
    key={light.color}
    style={{backgroundColor : i === index ? light.color : "white", 
        width :50,
        height:50,
        borderRadius:"50%",
        margin:5
    }}
    />
))}
</div>
</>  )
}

export default g