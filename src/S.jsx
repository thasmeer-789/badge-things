import React, { useState, useEffect } from 'react';

function S() {

  const [time, setTime] = useState({
    hour:0,
    minute:0,
    second:0
  });

  const [mode, setMode] = useState(null); // frwd, bkwd, null

  useEffect(()=>{

    if(mode === null) return;   // STOP

    const watch = setInterval(()=>{

      setTime(prev=>{
        let {hour,minute,second} = prev;

        // FORWARD
        if(mode === "frwd"){
          second++;

          if(second === 60){
            second = 0;
            minute++;
          }

          if(minute === 60){
            minute = 0;
            hour++;
          }

          if(hour === 24){
            hour = 0;
          }
        }

        // BACKWARD
        if(mode === "bkwd"){
          second--;

          if(second < 0){
            second = 59;
            minute--;
          }

          if(minute < 0){
            minute = 59;
            hour--;
          }

          if(hour < 0){
            hour = 23;
          }
        }

        return {hour,minute,second};
      });

    },0);

    return ()=> clearInterval(watch);

  },[mode]);

  const format = (n)=> n.toString().padStart(2,"0");

  return (
    <div style={{textAlign:"center",marginTop:"40px"}}>

      <h1>
        {format(time.hour)} : {format(time.minute)} : {format(time.second)}
      </h1>

      <button onClick={()=>setMode("frwd")}>FRWD</button>
      <button onClick={()=>setMode("bkwd")}>BKWD</button>
      <button onClick={()=>setMode(null)}>STOP</button>
      <button onClick={()=>setTime({hour:0,minute:0,second:0})}>RESET</button>

    </div>
  )
}

export default S;