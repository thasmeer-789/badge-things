import React from 'react'
import {useState, useEffect} from 'react'

function StopWatch() {
    const[time,setTime]=useState(0);
    const[mode,setMode]=useState(null);

    useEffect(()=>{
        if(mode === null)
            return;

        const timer = setInterval(()=>{
            setTime(prev => {
                if(mode === "forward") return prev + 1;
                if(mode === "backward") return prev > 0 ? prev - 1 : 0;
            });
        },1000);
        return() => clearInterval(timer);
    },[mode]);
  return (
    <>
    <div>
        <h1>{time}</h1>
        <button onClick={()=> setMode("forward")}>forward</button>
        <button onClick={()=>setMode("backward")}>backward</button>
        <button onClick={()=>setMode(null)}>stop</button>
        <button onClick={()=>setTime(0)}>reset</button>
    </div>
    </>
  )
}

export default StopWatch