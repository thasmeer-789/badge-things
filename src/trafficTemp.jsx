import React from 'react'
import { useState,useEffect } from 'react'
const colors =[
    {color : "red", delay : 3000},
    {color : "yellow", delay : 2000},
    {color : "green", delay : 1000},
]
function trafficTemp() {
    const [index,setIndex]=useState(0);

    useEffect(()=>{
        const timer = setTimeout(()=>{
            setIndex((prev)=>(prev +1) % colors.length)
        },colors[index].delay)
        return ()=>clearTimeout(timer)
    },[index])
  return (
   <div style={{backgroundColor: "black",width:50,height:70}}>
    {colors.map((light,i) => (
        <div
        key={light.color}
        style={{backgroundColor:i === index ? light.color:"white",
            height:50,
            width:50,
            borderRadius:"50%",
            margin : 5
        }}
        />
    ))}
   </div>
  )
}

export default trafficTemp