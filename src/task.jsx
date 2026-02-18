import React from 'react'
import { useState } from 'react'
function Template() {
    const[text,setText]=useState("")
    const[list, setList]=useState([])
    const[edit, setEdit]=useState(null)
    const[deleted, setDeleted]=useState([])
    const[search,setSearch]=useState("")

    const addItem =()=>{
        if(text.trim() === "")
            return;
        if(edit !== null){
              setList(list.map(t => t.id === edit ? {...t, todo : text} : t))
              setEdit(null)
        }else{
            setList([...list,{id : Date.now(), todo:text}])
        }
        setText("")
    }

    const editItem =(item) => {
        setText(item.todo)
        setEdit(item.id)
    }

    const deleteItem =(item)=>{
        setList(list.filter(t => t.id !== item.id))
        setDeleted(prev => [...prev,item])
    }

    const undo =(item) => {
        setDeleted(deleted.filter(t => t.id !== item.id))
        setList(prev => [...prev , item])
    }

    const filteredList = list.filter(t => t.todo.toLowerCase().includes(search.toLowerCase()))

  return (
    <>
    <input 
    type='text'
    value={text}
    onChange={(e)=>setText(e.target.value)}
    />
    <button onClick={addItem}>Add</button>

    <ul>
        {filteredList.map(item=>
        <li key={item.id}>
            {item.todo}
            <button onClick={()=>deleteItem(item)}>delete</button>
            <button onClick={()=>editItem(item)}>edit</button>
        </li>
        )}
    </ul>
    
    <input 
    type='text'
    value={search}
    onChange={(e)=>setSearch(e.target.value)}
    />

    <>
    <h1>Recycle BIN</h1>
    <ul>
        {deleted.map(item => (
            <li key={item.id}>
            {item.todo}
            <button onClick={()=> undo(item)}>undo</button>
            </li>
        ))}
    </ul>
    </>
    </>
  )
}

export default Template