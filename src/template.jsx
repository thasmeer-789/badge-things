import React from 'react'
import { useState } from 'react'
function Template() {
    const[text,setText]=useState("")
    const[list, setList]=useState([])

    const addItem =()=>{
        if(text.trim() === "")
            return;
        setList([...list,{id : Date.now(), todo:text}])
        setText("")
    }

    const deleteItem =(item)=>{
        setList(prev => prev.filter(t => t.id !== item.id))
    }

  return (
    <>
    <input 
    type='text'
    value={text}
    onChange={(e)=>setText(e.target.value)}
    />
    <button onClick={addItem}>Add</button>

    <ul>
        {list.map(item=>
        <li key={item.id}>
            {item.todo}
            <button onClick={()=>deleteItem(item)}>delete</button>
        </li>
        )}
    </ul>
    </>
  )
}

export default Template