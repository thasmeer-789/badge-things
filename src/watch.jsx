import React from 'react'
import { useState,useEffect } from 'react'
function Watch() {
    const [time,setTime]=useState(0)
    const [mode,setMode]=useState(null);

    useEffect(()=>{
        if(mode === null)
            return;
        
        const timer=setInterval(()=>{
            setTime(prev => {
                if(mode === "forward") return prev+ 1;
                if(mode === "backward") return prev > 0 ? prev -1 : 0;
            })
        },1000)
        return ()=>clearInterval(timer)
    },[mode])
  return (
    <div>
        <h1>{time}</h1>
        <button onClick={()=>setMode("forward")}>FORWARD</button>
        <button onClick={()=>setMode("backward")}>BACKWARD</button>
        <button onClick={()=>setMode(null)}>STOP</button>
        <button onClick={()=>setTime(0)}>RESET</button>
    </div>
  )
}

export default Watch