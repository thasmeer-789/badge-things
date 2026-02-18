import {useState} from 'react'

function Todos() {
    const [text,setText]=useState("");
    const [list, setList]=useState([]);
    const [editIndex,setEditIndex]=useState(null);

    const addItem = () => {
        if(text.trim()=== "") return;

        if(editIndex !== null) {
            setList(prev => 
                prev.map((item, i) =>
                i === editIndex ? text : item)
            );
            setEditIndex(null);
        }else{
            setList([...list,text])
            }
        setText("")
    };

    const removeItem = (index)=>{
        setList(prev => prev.filter((_,i)=>i !== index));
    }
    const editItem =(index)=>{
        setText(list[index]);
        setEditIndex(index);
    }

  return (
    <>
    <input 
    type='text'
    value={text}
    onChange={(e)=>setText(e.target.value)}
    />
    <button onClick={addItem}>add</button>
    <ul>
        {list.map((item,index)=> (
            <li key={index}>{item}
            <button onClick={()=>removeItem(index)}>remove</button>
            <button onClick={()=>editItem(index)}>edit</button>
            </li>
        ))}
    </ul>
    </>
  )
}

export default Todos