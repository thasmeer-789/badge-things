import React from 'react'
import { useState } from 'react'

function Todo() {
    const [text, setText]=useState("")
    const [list, setList]=useState([])
    const [edit, setEdit]=useState(null)
    const [deleted , setDeleted]=useState([])

    const addItem =() => {
        if(text.trim() === "")return;
        if(edit !== null){
            setList(t => t.map(item => item.id === edit ? {...item, todo : text} :item ))
            setEdit(null)
        }else{
            setList([...list, {id:Date.now(), todo:text}])
        }
        setText("")
    }

    const editItem =(item) => {
        setText(item.todo)
        setEdit(item.id)
    }

    const remove =(item) => {
        setList(prev => prev.filter(t => t.id !== item.id))
        setDeleted(prev => [...prev,item])
    }

    const undo = (item) => {
        setDeleted(prev => prev.filter(t => t.id !== item.id))
        setList(prev => [...prev,item]);
    }

  return (
    <>
    <h1>todo</h1>
    <input 
    type='text'
    value={text}
    onChange={(e)=>setText(e.target.value)}
    />
    <button onClick={addItem}>add</button>


    <ol>
        {list.map(item => (
            <li key={item.id}>
                {item.todo}
                <button onClick={()=>remove(item)}>delete</button>
                <button onClick={() => editItem(item)}>edit</button>
            </li>
        ))}
    </ol>
    <>
    <h1>deleted</h1>
    <ol>
        {deleted.map(item => 
            <li key={item.id}> 
            {item.todo}
            <button onClick={()=>undo(item)}>undo</button>
            </li>
        )}
    </ol>
    </>
    </>
    
    
  )
}

export default Todo