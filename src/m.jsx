import React from 'react'
import { useState,useEffect } from 'react'

const colors=[
    {color : "red", delay : 5000},
    {color : "yellow", delay : 3000},
    {color : "green", delay : 2000}
]
function M() {
    const [index,setIndex]=useState(0)

    useEffect(()=>{
        const timer =setTimeout(()=>{
            setIndex((prev)=>(prev +  1) %colors.length)
        },colors[index].delay)
        return ()=>(clearTimeout(timer))
    },[index])
  return (
    <div style={{backgroundColor:"silver",
        width:60,
        height:170,
        borderRadius:"90%",
        padding:7
    }}>
        {colors.map((light,i)=>
        <div
        key={light.color}
        style={{backgroundColor: i === index ? light.color:"black",
            height:40,
            width:40,
            borderRadius:"50%",
            margin:12
        }}
        />
        )}
    </div>
  )
}

export default M