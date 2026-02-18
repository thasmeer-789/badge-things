import React from 'react'
import {useState,useEffect} from 'react'
const lights = [
    {color : "red", delay : 2500},
    {color : "yellow", delay : 2000},
    {color : "green", delay : 1500}
]
function Effect() {
    const [index, setIndex]=useState(0);

    useEffect(()=>{
        const timer = setTimeout(()=>{
            setIndex((prev)=>(prev + 1) %lights.length)
        },lights[index].delay)
        return ()=> setTimeout(timer)
    },[index])
  return (
<>
<div style={{backgroundColor:"black", width:70,height:200, margin :200}}>
{lights.map((light,i)=> (
   <div 
   key={light.color}
   style={{backgroundColor : i === index ? light.color: "white",
    width:50,
    height:50,
    borderRadius:"50%",
    margin :7,
    padding :3
   }}/>
))}
</div>
</>
)
}

export default Effect