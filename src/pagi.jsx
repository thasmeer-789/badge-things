import React from 'react'
import { useState } from 'react'
function Pagi() {
    const words = [
        "apple","banana","cherry","date","elderberry",
    "fig","grape","honeydew","kiwi","lemon",
    "mango","nectarine","orange","papaya","quince",
    "raspberry","strawberry","tangerine","ugli","watermelon"
    ]

    const perPage =3;
    const[page,setPage]=useState(1);

    const start = (page - 1) *perPage;
    const currentItems = words.slice(start, start + perPage);

    const totalPages =Math.ceil(words.length / perPage);
  return (
    <div>
        <h3>page {page}</h3>
        {currentItems.map((item, i)=>(
            <li key={i}>{item}</li>
        ))}

        <button onClick={()=> setPage(page - 1)} disabled={page === 1}>prev</button>

        {[...Array(totalPages)].map((_, index)=>{
            const p = index + 1;
            return ( 
            <button
            key={p}
            onClick={()=>setPage(p)}
            style={{
                fontWeight: page === p ? "bold" : "normal"
            }}
            
            >
                {p}
            </button>
            );
        })}

        <button onClick={()=> setPage(page + 1)} disabled={page === totalPages}>Next</button>
    </div>
  )
}

export default Pagi