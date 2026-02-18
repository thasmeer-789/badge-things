import React from 'react'
import { useState } from 'react'
function Temp() {
    const [txt,setTxt]=useState("")
    const[list,setList]=useState([])
    const[edit , setEdit]=useState(null)
    const[bin ,setBin]=useState([])
    const[search,setSearch]=useState("")

    const addItem =()=>{
        if(txt.trim()==="")
            return;
        if(edit !== null){
            setList(list.map(t => t.id === edit ? {...t, tsk : txt} : t))
            setEdit(null)
        }else{
            setList([...list, {id:Date.now(),tsk:txt}])
        }
        setTxt("")
    }

    const editItem =(item)=>{
        setTxt(item.tsk)
        setEdit(item.id)
    }

    const remove =(item)=>{
        setList(list.filter(t => t.id !== item.id))
        setBin(prev => [...prev,item])
    }

    const undo =(item)=>{
        setBin(bin.filter(t => t.id !== item.id))
        setList(prev => [...prev,item])
    }

    const filteredList =list.filter(t => t.tsk.toLowerCase().includes(search.toLocaleLowerCase()))

  return (
  <>
  <input 
  type="text"
  value={txt}
  onChange={(e)=>setTxt(e.target.value)}
  />
  <button onClick={addItem}>add</button>
  <br/>
  <input 
  type='text'
  value={search}
  onChange={(e)=>setSearch(e.target.value)}
  />
  <ul>
    {filteredList.map(item => (
        <li key={item.id}>
            {item.tsk}
            <button onClick={()=>remove(item)}>remove</button>
            <button onClick={()=>editItem(item)}>edit</button>
        </li>
    ))}
  </ul>
  <>
  <h1>
    recycle bin
  </h1>
  <ul>
    {bin.map(item => (
        <li key={item.id}>
            {item.tsk}
            <button onClick={()=>undo(item)}>undo</button>
        </li>
    ))}
  </ul>
  </>
  </>
  )
}

export default Temp