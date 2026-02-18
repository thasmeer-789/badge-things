import React from 'react'
import { useState } from 'react'

function Trap() {
    const [text, setText]=useState("")
    const [list, setList]=useState([])
    const [edit , setEdit]=useState(null)
    const [deleted,setDeleted]=useState([])

    const addItem =() => {
        if(text.trim() === "")
            return;
        if(edit !== null){
            setList(prev => prev.map(t => t.id === edit ? {...t, todo : text} : item))
            setEdit(null)
        }else{
            setList([...list,{id : Date.now(), todo : text}])
        }
        setText("")
    }

    const remove = (item) => {
        setList(prev => prev.filter(t => t.id !== item.id))
        setDeleted(prev => [...prev,item])
    }

    const undo =(item) => {

        setDeleted(prev => prev.filter(t => t.id !== item.id))
        setList(prev => [...prev , item])
    }

    const editItem = (item) => {
        setText(item.todo)
        setEdit(item.id)
    }

    
  return (
    <>
    <h1>Todos</h1>
    <input
    type='text'
    value={text}
    onChange={(e)=>setText(e.target.value)}
    />
    <button onClick={addItem}>add</button>

   <ul>
    {list.map(item => (
        <li key={item.id}>
            {item.todo}
            <button onClick={()=>remove(item)}>Delete</button>
            <button onClick={()=>editItem(item)}>Edit</button>
        </li>
    ))}
   </ul>
   <>
   <h1>Recycle Bin</h1>
   <ul>
    {deleted.map(item => 
        <li key={item.id}>
            {item.todo}
            <button onClick={()=>undo(item)}>undo</button>
        </li>
    )}
   </ul>
   </>
    </>
  )
}

export default Trap