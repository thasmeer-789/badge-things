import React from 'react'
import {useState} from 'react'
function Todo() {

    const [text , setText]=useState("");
    const [list, setList]=useState([]);
    const [edit, setEdit]=useState(null)
    const [deletedItems, setDeletedItems]=useState([])

    const addItem = () => {
        if(text.trim() === "") return 
        if(edit !== null)
        {
            setList(prev => prev.map(item => item.id === edit ?{...item, task:text} : item))
            setEdit(null)
        
        }else{
            setList([...list, {id:Date.now(), task:text}])
        }
        setText("")
    }

    const editItem =(item) => {
        setText(item.task)
        setEdit(item.id)    
    }

    const removeItem = (task) => {
        setList(prev => prev.filter(item => item.id !== task.id))
        setDeletedItems([...deletedItems,task])
    }

    const undo = (item) => {
        setDeletedItems(prev => prev.filter(del => del.id !== item.id))
        setList([...list,item])
    }

  return (
    <>
    <input 
    type='text'
    value={text}
    onChange={(e)=> setText(e.target.value)}
    />
    <button onClick={addItem}>add</button>

    <ul>
        {list.map(item =>(
            <li key={item.id}>
                {item.task}
                <button onClick={()=>removeItem(item)}>remove</button>
                <button onClick={()=>editItem(item)}>edit</button>
                </li>
        ))}
    </ul>
    <>
    <h1>deleted</h1>
    <ul>
        {deletedItems.map(item => (
            <li key={item.id}>{item.task}<button onClick={()=>undo(item)}>undo</button></li>
        ))}
    </ul>
    </>
    </>
  )
}

export default Todo