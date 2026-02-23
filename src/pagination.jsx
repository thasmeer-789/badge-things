import React, { useState } from 'react'

function Pagination() {
    const words = [
         "Apple","Banana","Orange","Mango","Pineapple",
    "Grapes","Strawberry","Watermelon","Kiwi","Papaya",
    "Cherry","Guava","Peach","Pear","Plum",
    "Dragonfruit","Blueberry","Lychee","Fig","Pomegranate"
    ];
    const perPage = 5;
    const [page,setPage] = useState(1);

    const items = words.slice((page - 1)* perPage, page * perPage);
    const totalPages = Math.ceil(words.length / perPage);
   
  return (
    <div>
        {items.map((w,i) => (
            <li key={i}>
                {w}
            </li>
        ))}
        <button onClick={()=>setPage(page - 1)} disabled={page === 1}>prev</button>

        <button onClick={()=>setPage(page + 1)}disabled={page === totalPages}>next</button>
    </div>
  )
}

export default Pagination