import React from 'react'
import { useState,useEffect } from 'react'

const colors=[
    {color:"red",delay:5000},
    {color:"yellow",delay:4000},
    {color:"green",delay:3000},
]
function Light() {
    const[index,setIndex]=useState(0);

    useEffect(()=>{
        const timer =setTimeout(()=>(
            setIndex((prev)=>(prev + 1) %colors.length)
        ),colors[index].delay)
        return ()=>(clearTimeout(timer))
    },[index])
  return (
    <div style={{backgroundColor:"black",width:60,height:180}}>
        {colors.map((light,i) =>(
            <div 
            key={light.color}
            style={{backgroundColor:i=== index ? light.color : "grey",
                width:50,
                height:50,
                borderRadius:"50%",
                padding:2,
                marginTop:5,
                marginBottom:5
            }}
            />
        ))}
    </div>
  )
}

export default Light