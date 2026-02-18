import React from 'react'
import { useState,useEffect } from 'react'

const colors = [
    {color:"red" , delay:1000},
    {color:"yellow" , delay:1000},
    {color:"green" , delay:1000}
]
function Trf() {
    const[index,setIndex]=useState(0);

    useEffect(()=>{
        setTimeout(()=>{
            setIndex((prev)=>(prev +1) %colors.length)
        },colors[index].delay)
    },[index])
  return (
    <div style={{bg:"black",
        width:60,
        height:170,
        margin:5
    }}>
        {colors.map((item,i)=>(
            <div 
            key={item.color}
            style={{backgroundColor
:i === index ? item.color:"grey",
                height:50,
                width:50,
                borderRadius:"50%"
            }}
            />
        ))}
    </div>
  )
}

export default Trf