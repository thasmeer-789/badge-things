import React from 'react'
import { useState,useEffect } from 'react'

function Taskk() {
    const[txt,setTxt]=useState("");
    const[list,setList]=useState([]);
    const[search,setSearch]=useState("")

    const addItem =() => {
        if(txt.trim()===""){
            return;
        }
        setList([...list,{id:Date.now(), tsk:txt}]);
        setTxt("");
    }
    const filteredList= list.filter(p => p.tsk.toLowerCase()
    .includes(search.toLowerCase()))

    // useEffect(()=>{
    //     const searchy = setTimeout(() => {
    //         setSearch()
    //     });
    // })
  return (
    <div>
        <input 
        type='text'
        value={txt}
        onChange={(e)=>setTxt(e.target.value)}
        />
        <button onClick={addItem}>add</button>
        <input 
        type='text'
        value={search}
        onChange={(e)=>setSearch(e.target.value)}
        />
        <ul>
            {filteredList.map(item => (
                <li key={item.id}>
                    {item.tsk}
                </li>
            ))}
        </ul>
    </div>
  )
}

export default Taskk