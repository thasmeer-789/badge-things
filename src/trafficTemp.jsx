import React from 'react'
import { useState,useEffect } from 'react'
const colors =[
    {color : "red", delay : 3000},
    {color : "yellow", delay : 2000},
    {color : "green", delay : 1000},
]
function trafficTemp() {
  return (
   <div style={{backgroundColor: "black",width:50,height:70}}>
    {colors.map((light,i) => (
        <div
        key={light.color}
        style={{backgroundColor:"silver",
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