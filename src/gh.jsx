import React from 'react'
import { useState, useEffect } from 'react'
 const lights =[
    {color : "red" , duration : 5000},
    {color : "yellow" , duration : 4000},
    {color : "green" , duration : 2000}
 ]
function gh() {
    const [light,setLight]=useState(0);

 useEffect (()=>{
   const  timer = setTimeout(()=>{
    setLight(prev => prev + 1 %lights.length)
   },lights[light].duration)
   return( clearTimeout(timer))
 },light)

  return (
    <>
    <div style={{backgroundColor: "black"}}>
       {lights.map((t , i)  => 
        <div style={{backgroundColor : i == light ? t.color : "white" , width : 50 , height : 50 , borderRadius : "50%", margin: 5}}></div>
       )}
    </div>
    </>
  )
}

export default gh