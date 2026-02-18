import React from 'react'
import { useState } from 'react';

function Todo() {
    const [text,setText]=useState("");
    const [list,setList]=useState([])
    const [edit,setEdit]=useState(null)
    const [deleted,setDeleted]=useState([])
    const [search,setSearch]=useState("")

    const addItem =()=>{
        if(text.trim() === "")
            return;
        if(edit !== null){
            setList(list.map(t => t.id === edit ? {...t, task : text} : t))
            setEdit(null)
        }else{
            setList([...list,{id : Date.now(), task : text}])
        }
        setText("")
    }

    const editItem =(item) => {
        setText(item.task)
        setEdit(item.id)
    }

    const deletedItem =(item) => {
        setList(list.filter(t => t.id !== item.id))
        setDeleted(prev => [...prev,item])
    }

    const undo =(item)=> {
        setDeleted(list.filter( t => t.id !== item.id))
        setList(prev => [...prev,item])
    }

    const filteredList = list.filter(t => t.task.toLowerCase().includes(search.toLowerCase()))
  return (
    <>
    <input 
    type='text'
    value={text}
    onChange={(e)=>setText(e.target.value)}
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
                {item.task}
                <button onClick={()=> deletedItem(item)}>delete</button>
                <button onClick={()=>editItem(item)}>edit</button>
            </li>
        ))}
    </ul>
    <>
    <h1>recycle Bin</h1>
    <ul>
        {deleted.map(item => (
            <li key={item.id}>
                {item.task}
                <button onClick={()=>undo(item)}>undo</button>
            </li>
        ))}
    </ul>
    </>
    </>
  )
}

export default Todo