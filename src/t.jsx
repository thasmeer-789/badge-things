import React from 'react'
import { useState,useEffect } from 'react'

const colors=[
    {color:"red",delay:4000},
    {color:"yellow",delay:3000},
    {color:"green",delay:2000}
]

function T() {
    const[index,setIndex]=useState(0)

    useEffect(()=>{
        const timer = setTimeout(()=>{
            setIndex((prev) => (prev + 1) % colors.length)
        },colors[index].delay)
        return()=>clearTimeout(timer)
    },[index])
  return (
    <div 
    style={{
        backgroundColor:"black",
        width:60,
        height:170
    }}>
        {colors.map((item,i)=>(
            <div
            key={item.color}
            style={{backgroundColor:i === index ? 
                item.color:"white",
                height:50,
                width:50,
                borderRadius:"50%",
                marigin:5
            }}
            />
        ))}
    </div>
  )
}

export default T