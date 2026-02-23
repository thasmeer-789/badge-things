import React from 'react'
import { useState,useEffect } from 'react'

const colors = [
    {color:"red", delay:800},
    {color:"yellow", delay:900},
    {color:"green", delay:900}
]
function TR() {
    const[index,setIndex]=useState(0);

    useEffect(()=>{
        const light = setTimeout(()=>{
            setIndex((prev)=>(prev + 1) % colors.length)
        },colors[index].delay)
        return ()=>clearTimeout(light)
    },[index])
  return (
    <div
    style={{backgroundColor:"beige",
        width:60,
        height:170
    }}
    >
        {colors.map((item,i)=>(
            <div 
            key={item.color}
            style={{backgroundColor: i === index ? 
                item.color : "grey",
                height:50,
                width:50,
                borderRadius:"50%",
                margin:5
                
            }}
            />
        ))}
    </div>
  )
}

export default TR