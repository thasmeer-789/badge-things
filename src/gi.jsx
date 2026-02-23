import React from 'react'
import { useState,useEffect } from 'react'
const colors=[
    {color:"red", delay:5000},
    {color:"yellow", delay:4000},
    {color:"green", delay:3000},
]
function G() {
    const[index,setIndex]=useState(0)

    useEffect(()=>{
        const timer = setTimeout(()=>{
            setIndex((prev)=>(prev + 1) % colors.length)
        },colors[index].delay)
        return ()=>clearTimeout(timer)
    },[index])
  return (
   <div style={{backgroundColor:"black",
    width:70,
    height:170,
   }}>
    {colors.map((item,i)=>(
        <div 
        key={item.color}
        style={{backgroundColor: i === index ? item.color :"white",
            width :50,
            height:50,
            borderRadius:"50%",
            margin:5
        }}
        /> 
    ))}
   </div>
  )
}

export default G